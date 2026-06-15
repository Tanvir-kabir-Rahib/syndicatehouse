import Link from "next/link";
import { Activity, FileClock, LayoutDashboard, MailCheck, MessageSquareWarning, Users } from "lucide-react";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/allowed-emails", label: "Allowed emails", icon: MailCheck },
  { href: "/admin/pending-notes", label: "Pending notes", icon: FileClock, count: 7 },
  { href: "/admin#users", label: "Users", icon: Users },
  { href: "/admin#reports", label: "Reports", icon: MessageSquareWarning, count: 3 },
  { href: "/admin#audit", label: "Audit logs", icon: Activity },
];

export function AdminNav() {
  return (
    <div className="surface flex gap-1 overflow-x-auto rounded-2xl p-1.5">
      {items.map((item) => (
        <Link href={item.href} key={item.label} className="text-muted flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-[11px] font-bold hover:bg-muted hover:text-[var(--foreground)]">
          <item.icon className="size-3.5" />
          {item.label}
          {item.count ? <span className="rounded-full bg-red-500/10 px-1.5 py-0.5 text-[9px] text-red-500">{item.count}</span> : null}
        </Link>
      ))}
    </div>
  );
}
