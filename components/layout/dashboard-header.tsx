"use client";

import { Bell, Command, Menu, Search, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { UserAvatar } from "@/components/ui/avatar";
import { SearchCommand } from "@/components/layout/search-command";

export function DashboardHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-18 items-center gap-3 border-b border-subtle bg-[color-mix(in_srgb,var(--background)_83%,transparent)] px-4 backdrop-blur-xl sm:px-6 lg:px-8">
        <Button className="lg:hidden" variant="ghost" size="icon" onClick={onMenuClick}>
          <Menu className="size-5" />
        </Button>
        <button
          className="text-muted hidden h-10 w-full max-w-md items-center gap-3 rounded-xl border border-subtle bg-[var(--card)] px-3 text-left text-xs shadow-sm hover:border-emerald-500/25 hover:bg-[var(--card-solid)] sm:flex"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="size-4" />
          <span className="flex-1">Search notes, courses, or people...</span>
          <span className="flex items-center gap-1 rounded-md border border-subtle bg-muted px-1.5 py-1 text-[10px] font-semibold">
            <Command className="size-2.5" /> K
          </span>
        </button>
        <div className="ml-auto flex items-center gap-1">
          <span className="mr-2 hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold text-emerald-700 md:flex dark:text-emerald-300">
            <ShieldCheck className="size-3.5" />
            Approved member
          </span>
          <Button className="sm:hidden" variant="ghost" size="icon" onClick={() => setSearchOpen(true)}>
            <Search className="size-4" />
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="size-4" />
            <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-[var(--background)] bg-emerald-500" />
          </Button>
          <UserAvatar name="Tanvir Ahmed" size="sm" className="ml-1 hidden sm:inline-flex" />
        </div>
      </header>
      <SearchCommand open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
