import { unstable_noStore as noStore } from "next/cache";
import { allowedEmails as demoAllowedEmails } from "@/lib/demo-data";
import { createClient } from "@/lib/supabase/server";
import type { AllowedEmail } from "@/types/database";

export async function listAllowedEmails(): Promise<AllowedEmail[]> {
  noStore();
  const supabase = await createClient();
  if (!supabase) return demoAllowedEmails;
  const { data, error } = await supabase.from("allowed_emails").select("*").order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((item) => ({
    id: item.id,
    email: item.email,
    role: item.role,
    department: item.department ?? "Unassigned",
    batch: item.batch ?? "Unassigned",
    created_at: item.created_at,
    status: "active",
  }));
}
