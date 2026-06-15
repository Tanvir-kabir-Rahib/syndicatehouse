"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { allowedEmailSchema, bulkEmailsSchema } from "@/lib/validations/admin";

async function requireAdmin() {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, userId: "demo-admin" };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Authentication required.");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || !["super_admin", "admin"].includes(profile.role)) throw new Error("Administrator access required.");
  return { supabase, userId: user.id };
}

export async function addAllowedEmailAction(formData: FormData) {
  const parsed = allowedEmailSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid details." };
  const { supabase, userId } = await requireAdmin();
  if (!supabase) return { success: true };

  const { error } = await supabase.from("allowed_emails").insert({ ...parsed.data, added_by: userId });
  if (error) return { success: false, error: error.code === "23505" ? "That email is already approved." : "Could not add the email." };
  revalidatePath("/admin/allowed-emails");
  return { success: true };
}

export async function bulkAddAllowedEmailsAction(formData: FormData) {
  const parsed = bulkEmailsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Check the email list." };
  const { supabase, userId } = await requireAdmin();
  if (!supabase) return { success: true, count: parsed.data.emails.length };
  const rows = parsed.data.emails.map((email) => ({ email, role: parsed.data.role, department: parsed.data.department, batch: parsed.data.batch, added_by: userId }));
  const { error } = await supabase.from("allowed_emails").upsert(rows, { onConflict: "email", ignoreDuplicates: true });
  if (error) return { success: false, error: "Could not add the email list." };
  revalidatePath("/admin/allowed-emails");
  return { success: true, count: rows.length };
}

export async function removeAllowedEmailAction(id: string) {
  const { supabase } = await requireAdmin();
  if (!supabase) return { success: true };
  const { error } = await supabase.from("allowed_emails").delete().eq("id", id);
  if (error) return { success: false, error: "Could not remove access." };
  revalidatePath("/admin/allowed-emails");
  return { success: true };
}

export async function reviewNoteAction(noteId: string, decision: "approved" | "rejected") {
  const { supabase, userId } = await requireAdmin();
  if (!supabase) return { success: true };
  const { error } = await supabase.from("notes").update({
    status: decision,
    reviewed_by: userId,
    reviewed_at: new Date().toISOString(),
  }).eq("id", noteId);
  if (error) return { success: false, error: "Could not update the note." };
  revalidatePath("/admin/pending-notes");
  revalidatePath("/library");
  return { success: true };
}
