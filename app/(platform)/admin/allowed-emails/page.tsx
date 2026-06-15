import { MailCheck } from "lucide-react";
import { AdminNav } from "@/components/admin/admin-nav";
import { AllowedEmailsManager } from "@/components/admin/allowed-emails-manager";
import { listAllowedEmails } from "@/lib/data/admin";

export const metadata = { title: "Allowed emails" };

export default async function AllowedEmailsPage() {
  const allowedEmails = await listAllowedEmails();
  return (
    <div className="space-y-7">
      <div><div className="mb-2 flex items-center gap-2 text-emerald-600"><MailCheck className="size-4" /><span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Access control</span></div><h1 className="font-display text-3xl font-extrabold sm:text-4xl">Allowed emails</h1><p className="text-muted mt-2 text-sm">Control who can create an account and which role, department, and batch they inherit.</p></div>
      <AdminNav />
      <AllowedEmailsManager initialEmails={allowedEmails} />
    </div>
  );
}
