"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, getAdminKeyStatus } from "@/lib/supabase/admin";
import { isDemoMode } from "@/lib/supabase/config";

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").transform((value) => value.toLowerCase()),
  password: z.string().min(6, "Password must contain at least 6 characters."),
});

export type LoginState = { error?: string; fields?: { email: string } };

export async function signInAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Check your sign-in details.",
      fields: { email: String(formData.get("email") ?? "") },
    };
  }

  const { email, password } = parsed.data;

  if (isDemoMode) {
    if (!["admin@example.com", "student@example.com"].includes(email)) {
      redirect(`/access-denied?email=${encodeURIComponent(email)}`);
    }
    redirect(email === "admin@example.com" ? "/admin" : "/dashboard");
  }

  const admin = createAdminClient();
  if (!admin) {
    const { isValid } = getAdminKeyStatus();
    console.error("Supabase admin client unavailable:", {
      hasUrl: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      hasValidServerKey: isValid,
    });
    return { error: "The server API key is missing or invalid. Check your Supabase server key." };
  }

  const { data: allowed, error: lookupError } = await admin
    .from("allowed_emails")
    .select("email")
    .eq("email", email)
    .maybeSingle();

  if (lookupError) {
    console.error("Allowed-email lookup failed:", {
      code: lookupError.code,
      message: lookupError.message,
    });
    return { error: "Access verification failed. Confirm the database migration was applied." };
  }
  if (!allowed) redirect(`/access-denied?email=${encodeURIComponent(email)}`);

  const supabase = await createClient();
  if (!supabase) return { error: "Supabase authentication is not configured." };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Incorrect email or password." };

  // The database trigger creates/synchronizes the profile from allowed_emails.
  redirect("/dashboard");
}

export async function signOutAction() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
