"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChevronDown,
  FileClock,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  MessageCircleMore,
  Plus,
  Settings2,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import { departments } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { UserAvatar } from "@/components/ui/avatar";

const primaryNav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/library", label: "Notes library", icon: LibraryBig },
  { href: "/courses", label: "My courses", icon: GraduationCap },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/upload", label: "Upload note", icon: UploadCloud },
];

const communityNav = [
  { href: "/library?view=discussion", label: "Discussions", icon: MessageCircleMore },
  { href: "/library?sort=recent", label: "Recent activity", icon: FileClock },
];

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  count,
}: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  active: boolean;
  count?: number;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-semibold",
        active
          ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
          : "text-muted hover:bg-muted hover:text-[var(--foreground)]",
      )}
    >
      <Icon className="size-[17px]" strokeWidth={active ? 2.4 : 2} />
      <span className="flex-1">{label}</span>
      {count ? <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] text-emerald-700 dark:text-emerald-300">{count}</span> : null}
    </Link>
  );
}

export function AppSidebar({ mobileOpen, onMobileClose }: { mobileOpen: boolean; onMobileClose: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/dashboard" ? pathname === href : pathname.startsWith(href.split("?")[0]);

  return (
    <>
      {mobileOpen ? <button aria-label="Close menu" className="fixed inset-0 z-40 bg-[#071612]/55 backdrop-blur-sm lg:hidden" onClick={onMobileClose} /> : null}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-subtle bg-[color-mix(in_srgb,var(--card-solid)_94%,transparent)] px-4 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-between px-2">
          <Logo href="/dashboard" />
          <Button className="lg:hidden" variant="ghost" size="icon" onClick={onMobileClose}>
            <X className="size-5" />
          </Button>
        </div>

        <Button asChild className="mb-5 w-full">
          <Link href="/upload" onClick={onMobileClose}>
            <Plus className="size-4" />
            New upload
          </Link>
        </Button>

        <nav className="flex-1 space-y-6 overflow-y-auto pb-5">
          <div>
            <p className="text-muted mb-2 px-3 text-[10px] font-extrabold tracking-[0.15em] uppercase">Workspace</p>
            <div className="space-y-1">
              {primaryNav.map((item) => <NavItem key={item.href} {...item} active={isActive(item.href)} count={item.href === "/bookmarks" ? 12 : undefined} />)}
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between px-3">
              <p className="text-muted text-[10px] font-extrabold tracking-[0.15em] uppercase">Departments</p>
              <ChevronDown className="text-muted size-3.5" />
            </div>
            <div className="space-y-1">
              {departments.slice(0, 4).map((department) => (
                <Link
                  href={`/courses?department=${department.short_code}`}
                  key={department.id}
                  className="text-muted flex h-9 items-center gap-3 rounded-xl px-3 text-[12px] font-semibold hover:bg-muted hover:text-[var(--foreground)]"
                >
                  <span className="size-2.5 rounded-full ring-4 ring-current/8" style={{ backgroundColor: department.color, color: department.color }} />
                  <span className="truncate">{department.short_code}</span>
                  <span className="ml-auto text-[10px] opacity-65">{department.id === "me" ? 24 : department.id === "cse" ? 18 : 12}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-muted mb-2 px-3 text-[10px] font-extrabold tracking-[0.15em] uppercase">Community</p>
            <div className="space-y-1">
              {communityNav.map((item) => <NavItem key={item.href} {...item} active={false} />)}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/15 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="size-4" />
              Verified workspace
            </div>
            <p className="text-muted mt-1.5 text-[10px] leading-4">Private resources for approved IUT students.</p>
          </div>
        </nav>

        <div className="border-t border-subtle py-4">
          <div className="flex items-center gap-3 rounded-2xl p-2 hover:bg-muted">
            <UserAvatar name="Tanvir Ahmed" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">Tanvir Ahmed</p>
              <p className="text-muted truncate text-[10px]">ME-2024 · Member</p>
            </div>
            <Link href="/admin" aria-label="Admin settings" className="text-muted rounded-lg p-2 hover:bg-[var(--card-solid)] hover:text-[var(--foreground)]">
              <Settings2 className="size-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
