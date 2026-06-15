"use client";

import { MailPlus, Search, Trash2, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { AllowedEmail, UserRole } from "@/types/database";
import { formatRelativeDate, titleCase } from "@/lib/utils";
import { addAllowedEmailAction, bulkAddAllowedEmailsAction, removeAllowedEmailAction } from "@/app/(platform)/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/ui/avatar";

const selectClass = "h-11 rounded-xl border border-subtle bg-[var(--card-solid)] px-3 text-xs font-semibold outline-none";

export function AllowedEmailsManager({ initialEmails }: { initialEmails: AllowedEmail[] }) {
  const [emails, setEmails] = useState(initialEmails);
  const [query, setQuery] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const filtered = useMemo(() => emails.filter((item) => `${item.email} ${item.department} ${item.batch}`.toLowerCase().includes(query.toLowerCase())), [emails, query]);

  async function addEmail(formData: FormData) {
    const result = await addAllowedEmailAction(formData);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    const email = String(formData.get("email")).toLowerCase();
    const next: AllowedEmail = {
      id: crypto.randomUUID(),
      email,
      role: String(formData.get("role")) as UserRole,
      department: String(formData.get("department")),
      batch: String(formData.get("batch")),
      created_at: new Date().toISOString(),
      status: "invited",
    };
    setEmails([next, ...emails]);
    toast.success(`${email} is now approved`);
  }

  async function bulkAdd(formData: FormData) {
    const result = await bulkAddAllowedEmailsAction(formData);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(`${result.count ?? 0} approved emails processed`);
    setShowBulk(false);
  }

  async function remove(item: AllowedEmail) {
    const result = await removeAllowedEmailAction(item.id);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    setEmails(emails.filter((email) => email.id !== item.id));
    toast.success(`Access removed for ${item.email}`);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="surface overflow-hidden rounded-3xl">
        <div className="flex flex-col gap-3 border-b border-subtle p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1"><Search className="text-muted absolute left-3 top-1/2 size-4 -translate-y-1/2" /><Input value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 bg-muted pl-9" placeholder="Search approved emails..." /></div>
          <Button variant="outline" size="sm" onClick={() => setShowBulk(!showBulk)}><Upload className="size-3.5" /> Bulk add</Button>
        </div>
        {showBulk ? (
          <form action={bulkAdd} className="border-b border-subtle bg-emerald-500/4 p-5">
            <p className="text-xs font-bold">Bulk approval</p><p className="text-muted mt-1 text-[10px]">Paste up to 200 emails, separated by lines or commas.</p>
            <Textarea name="emails" className="mt-3 min-h-28" placeholder={"student1@iut-dhaka.edu\nstudent2@iut-dhaka.edu"} required />
            <div className="mt-3 grid gap-2 sm:grid-cols-3"><select name="role" className={selectClass}><option value="member">Member</option><option value="moderator">Moderator</option></select><Input name="department" className="h-11" defaultValue="Mechanical Engineering" required /><Input name="batch" className="h-11" defaultValue="ME-2024" required /></div>
            <div className="mt-3 flex justify-end"><Button size="sm" type="submit">Process list</Button></div>
          </form>
        ) : null}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead><tr className="text-muted border-b border-subtle text-[9px] font-extrabold tracking-[0.12em] uppercase"><th className="px-5 py-3">Member</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Department / Batch</th><th className="px-4 py-3">Added</th><th className="px-4 py-3">Status</th><th className="px-5 py-3" /></tr></thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-subtle last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-4"><div className="flex items-center gap-3"><UserAvatar name={item.email} size="sm" /><span className="text-xs font-bold">{item.email}</span></div></td>
                  <td className="px-4 py-4"><Badge tone={item.role.includes("admin") ? "violet" : item.role === "moderator" ? "blue" : "default"}>{titleCase(item.role)}</Badge></td>
                  <td className="px-4 py-4"><p className="text-[11px] font-semibold">{item.department}</p><p className="text-muted mt-0.5 text-[9px]">{item.batch}</p></td>
                  <td className="text-muted px-4 py-4 text-[10px]">{formatRelativeDate(item.created_at)}</td>
                  <td className="px-4 py-4"><Badge tone={item.status === "active" ? "green" : "amber"}>{titleCase(item.status)}</Badge></td>
                  <td className="px-5 py-4"><button onClick={() => remove(item)} aria-label={`Remove ${item.email}`} className="text-muted rounded-lg p-2 hover:bg-red-500/10 hover:text-red-500"><Trash2 className="size-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="surface h-fit rounded-3xl p-5">
        <div className="flex items-center gap-2"><span className="grid size-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><MailPlus className="size-5" /></span><div><h2 className="text-sm font-bold">Approve an email</h2><p className="text-muted text-[9px]">Grant one person workspace access.</p></div></div>
        <form action={addEmail} className="mt-5 space-y-4">
          <label className="block"><span className="mb-1.5 block text-[10px] font-bold">Email</span><Input name="email" type="email" className="h-11" placeholder="student@iut-dhaka.edu" required /></label>
          <label className="block"><span className="mb-1.5 block text-[10px] font-bold">Role</span><select name="role" className={`${selectClass} w-full`} defaultValue="member"><option value="member">Member</option><option value="moderator">Moderator</option><option value="admin">Admin</option></select></label>
          <label className="block"><span className="mb-1.5 block text-[10px] font-bold">Department</span><Input name="department" className="h-11" defaultValue="Mechanical Engineering" required /></label>
          <label className="block"><span className="mb-1.5 block text-[10px] font-bold">Batch</span><Input name="batch" className="h-11" defaultValue="ME-2024" required /></label>
          <Button type="submit" className="w-full"><MailPlus className="size-4" /> Approve email</Button>
        </form>
      </aside>
    </div>
  );
}
