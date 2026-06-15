import Link from "next/link";
import { Activity, ArrowRight, FileCheck2, FileClock, MailCheck, MessageSquareWarning, ShieldCheck, Users } from "lucide-react";
import { allowedEmails, auditLogs, notes } from "@/lib/demo-data";
import { formatRelativeDate } from "@/lib/utils";
import { AdminNav } from "@/components/admin/admin-nav";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Admin" };

export default function AdminPage() {
  const pending = notes.filter((note) => note.status === "pending");
  const auditTones = {
    green: "bg-emerald-500 ring-emerald-500/10",
    blue: "bg-blue-500 ring-blue-500/10",
    amber: "bg-amber-500 ring-amber-500/10",
    red: "bg-red-500 ring-red-500/10",
  } as const;
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><div className="mb-2 flex items-center gap-2 text-emerald-600"><ShieldCheck className="size-4" /><span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Secure administration</span></div><h1 className="font-display text-3xl font-extrabold sm:text-4xl">Admin control center</h1><p className="text-muted mt-2 text-sm">Manage access, moderate uploads, and review workspace activity.</p></div>
        <Badge tone="violet"><ShieldCheck className="size-3" /> Super administrator</Badge>
      </div>
      <AdminNav />
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Approved members" value="624" detail="38 added this month" icon={Users} tone="green" />
        <StatCard label="Pending notes" value="7" detail="Oldest is 14h" icon={FileClock} tone="amber" />
        <StatCard label="Approved resources" value="1,284" detail="84 this month" icon={FileCheck2} tone="blue" />
        <StatCard label="Open reports" value="3" detail="2 require action" icon={MessageSquareWarning} tone="violet" />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
        <section className="surface rounded-3xl p-5">
          <div className="flex items-center justify-between"><div><p className="text-muted text-[10px] font-extrabold uppercase">Moderation</p><h2 className="font-display mt-1 text-xl font-extrabold">Pending uploads</h2></div><Button asChild variant="ghost" size="sm"><Link href="/admin/pending-notes">Review all <ArrowRight className="size-3.5" /></Link></Button></div>
          <div className="mt-4 space-y-2">
            {pending.concat(notes.slice(0, 2).map((note, index) => ({ ...note, id: `admin-pending-${index}`, status: "pending" as const }))).map((note) => (
              <Link href="/admin/pending-notes" key={note.id} className="flex items-center gap-3 rounded-2xl border border-subtle p-3 hover:bg-muted">
                <span className="grid size-10 place-items-center rounded-xl bg-amber-500/10 text-amber-600"><FileClock className="size-4" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold">{note.title}</p><p className="text-muted mt-1 text-[9px]">{note.uploader_name} · {note.course_code}</p></div>
                <Badge tone="amber">Review</Badge>
              </Link>
            ))}
          </div>
        </section>

        <section className="surface rounded-3xl p-5" id="audit">
          <div className="flex items-center justify-between"><div><p className="text-muted text-[10px] font-extrabold uppercase">Traceability</p><h2 className="font-display mt-1 text-xl font-extrabold">Recent audit log</h2></div><Activity className="text-muted size-5" /></div>
          <div className="mt-4 space-y-1">
            {auditLogs.map((log) => <div key={log.id} className="flex gap-3 rounded-2xl p-3 hover:bg-muted"><span className={`mt-1.5 size-2 shrink-0 rounded-full ring-4 ${auditTones[log.tone]}`} /><div className="min-w-0 flex-1"><p className="text-[11px]"><strong>{log.actor}</strong> {log.action.toLowerCase()}</p><p className="text-muted mt-0.5 truncate text-[9px]">{log.target}</p></div><span className="text-muted shrink-0 text-[8px]">{formatRelativeDate(log.created_at)}</span></div>)}
          </div>
        </section>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/allowed-emails" className="surface flex items-center gap-4 rounded-2xl p-5 hover:-translate-y-0.5 hover:border-emerald-500/20"><span className="grid size-11 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><MailCheck className="size-5" /></span><div><p className="text-sm font-bold">Allowed emails</p><p className="text-muted mt-1 text-[10px]">{allowedEmails.length} sample entries</p></div><ArrowRight className="text-muted ml-auto size-4" /></Link>
        <Link href="/admin/pending-notes" className="surface flex items-center gap-4 rounded-2xl p-5 hover:-translate-y-0.5 hover:border-amber-500/20"><span className="grid size-11 place-items-center rounded-xl bg-amber-500/10 text-amber-600"><FileClock className="size-5" /></span><div><p className="text-sm font-bold">Review queue</p><p className="text-muted mt-1 text-[10px]">7 notes awaiting review</p></div><ArrowRight className="text-muted ml-auto size-4" /></Link>
        <div className="surface flex items-center gap-4 rounded-2xl p-5" id="reports"><span className="grid size-11 place-items-center rounded-xl bg-red-500/10 text-red-500"><MessageSquareWarning className="size-5" /></span><div><p className="text-sm font-bold">Reported comments</p><p className="text-muted mt-1 text-[10px]">3 open reports</p></div><ArrowRight className="text-muted ml-auto size-4" /></div>
      </section>
    </div>
  );
}
