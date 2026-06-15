"use client";

import Link from "next/link";
import { Bookmark, Download, Eye, FileText, MessageCircle, MoreHorizontal, ThumbsUp } from "lucide-react";
import { useState } from "react";
import type { Note } from "@/types/database";
import { cn, formatFileSize, formatRelativeDate, titleCase } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ApprovalBadge } from "@/components/notes/approval-badge";
import { toast } from "sonner";

const accents: Record<string, { bg: string; icon: string; glow: string }> = {
  emerald: { bg: "from-emerald-500/17 via-emerald-500/7 to-cyan-500/8", icon: "bg-emerald-500 text-white", glow: "bg-emerald-400" },
  orange: { bg: "from-orange-500/17 via-orange-500/7 to-rose-500/8", icon: "bg-orange-500 text-white", glow: "bg-orange-400" },
  violet: { bg: "from-violet-500/17 via-violet-500/7 to-indigo-500/8", icon: "bg-violet-500 text-white", glow: "bg-violet-400" },
  blue: { bg: "from-blue-500/17 via-blue-500/7 to-cyan-500/8", icon: "bg-blue-500 text-white", glow: "bg-blue-400" },
  amber: { bg: "from-amber-500/17 via-amber-500/7 to-orange-500/8", icon: "bg-amber-500 text-white", glow: "bg-amber-400" },
};

export function NoteCard({ note, compact = false }: { note: Note; compact?: boolean }) {
  const [saved, setSaved] = useState(false);
  const accent = accents[note.accent] ?? accents.emerald;

  if (compact) return <NoteListItem note={note} />;

  return (
    <article className="surface group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-emerald-500/20 hover:shadow-[0_22px_55px_rgba(8,50,36,.1)]">
      <Link href={`/notes/${note.id}`} className={cn("relative block h-40 overflow-hidden bg-gradient-to-br p-5", accent.bg)}>
        <div className="dot-grid absolute inset-0 opacity-35" />
        <div className={cn("absolute -right-10 -top-10 size-36 rounded-full opacity-20 blur-3xl", accent.glow)} />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className={cn("grid size-11 place-items-center rounded-2xl shadow-lg", accent.icon)}>
              <FileText className="size-5" />
            </span>
            <span className="rounded-lg border border-white/40 bg-white/65 px-2 py-1 text-[9px] font-extrabold tracking-widest text-slate-700 uppercase backdrop-blur-md dark:border-white/10 dark:bg-black/20 dark:text-slate-200">PDF</span>
          </div>
          <div>
            <span className="text-[10px] font-extrabold tracking-[0.14em] text-[var(--muted)] uppercase">{note.course_code}</span>
            <div className="mt-2 h-1 w-16 rounded-full bg-white/70 dark:bg-white/25" />
            <div className="mt-2 h-1 w-28 rounded-full bg-white/45 dark:bg-white/15" />
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge tone={note.note_type === "lecture" ? "green" : note.note_type === "previous_question" ? "amber" : "blue"}>
                {titleCase(note.note_type)}
              </Badge>
              {note.status !== "approved" ? <ApprovalBadge status={note.status} /> : null}
            </div>
            <Link href={`/notes/${note.id}`} className="font-display line-clamp-2 text-[17px] font-extrabold leading-6 hover:text-emerald-600 dark:hover:text-emerald-400">
              {note.title}
            </Link>
          </div>
          <button
            aria-label={saved ? "Remove bookmark" : "Add bookmark"}
            onClick={() => {
              setSaved(!saved);
              toast.success(saved ? "Removed from bookmarks" : "Saved to bookmarks");
            }}
            className={cn("rounded-xl p-2", saved ? "bg-emerald-500/12 text-emerald-600" : "text-muted hover:bg-muted hover:text-[var(--foreground)]")}
          >
            <Bookmark className="size-4" fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <p className="text-muted mt-2 line-clamp-2 text-xs leading-5">{note.description}</p>

        <div className="text-muted mt-4 flex items-center justify-between border-t border-subtle pt-4 text-[10px] font-semibold">
          <span>{note.uploader_name} · {formatRelativeDate(note.created_at)}</span>
          <span>{formatFileSize(note.file_size)}</span>
        </div>
        <div className="text-muted mt-3 flex items-center gap-4 text-[10px] font-bold">
          <span className="flex items-center gap-1"><Eye className="size-3.5" /> {note.views.toLocaleString()}</span>
          <span className="flex items-center gap-1"><Download className="size-3.5" /> {note.downloads}</span>
          <span className="flex items-center gap-1"><ThumbsUp className="size-3.5" /> {note.votes}</span>
          <span className="ml-auto flex items-center gap-1"><MessageCircle className="size-3.5" /> {note.comment_count}</span>
        </div>
      </div>
    </article>
  );
}

export function NoteListItem({ note }: { note: Note }) {
  const accent = accents[note.accent] ?? accents.emerald;
  return (
    <article className="surface group flex items-center gap-4 rounded-2xl p-3.5 hover:border-emerald-500/20 hover:shadow-lg">
      <Link href={`/notes/${note.id}`} className={cn("grid size-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br", accent.bg)}>
        <FileText className={cn("size-5", accent.icon.split(" ")[0].replace("bg-", "text-"))} />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Link href={`/notes/${note.id}`} className="truncate text-sm font-bold hover:text-emerald-600">{note.title}</Link>
          {note.status !== "approved" ? <ApprovalBadge status={note.status} /> : null}
        </div>
        <p className="text-muted mt-1 truncate text-[11px]">{note.course_code} · {note.uploader_name} · {formatRelativeDate(note.created_at)}</p>
      </div>
      <div className="text-muted hidden w-20 text-right text-[11px] font-semibold sm:block">{formatFileSize(note.file_size)}</div>
      <div className="text-muted hidden w-16 items-center gap-1 text-[11px] font-semibold md:flex"><Eye className="size-3.5" /> {note.views}</div>
      <Badge className="hidden lg:inline-flex" tone="default">{titleCase(note.note_type)}</Badge>
      <button aria-label="More options" className="text-muted rounded-xl p-2 hover:bg-muted"><MoreHorizontal className="size-4" /></button>
    </article>
  );
}
