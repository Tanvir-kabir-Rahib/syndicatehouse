"use client";

import Link from "next/link";
import { BookOpen, FileText, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { courses, notes } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";

export function SearchCommand({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const results = useMemo(() => {
    const normalized = query.toLowerCase();
    if (!normalized) return notes.slice(0, 3);
    return notes.filter((note) => `${note.title} ${note.course_name} ${note.tags.join(" ")}`.toLowerCase().includes(normalized)).slice(0, 5);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-center bg-[#071612]/55 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div className="surface-solid h-fit w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-subtle px-5">
          <Search className="text-muted size-5" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-16 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
            placeholder="Search across Syndicate House..."
          />
          <button aria-label="Close search" className="text-muted rounded-lg p-2 hover:bg-muted" onClick={onClose}><X className="size-4" /></button>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-3">
          <p className="text-muted px-3 pb-2 pt-1 text-[10px] font-extrabold tracking-[0.15em] uppercase">{query ? "Search results" : "Recently popular"}</p>
          {results.map((note) => (
            <Link href={`/notes/${note.id}`} onClick={onClose} key={note.id} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-muted">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><FileText className="size-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">{note.title}</span>
                <span className="text-muted mt-0.5 block text-xs">{note.course_code} · {note.uploader_name}</span>
              </span>
              <Badge tone="green">PDF</Badge>
            </Link>
          ))}
          {!results.length ? <p className="text-muted px-3 py-10 text-center text-sm">No notes found. Try a course code or topic.</p> : null}
          <p className="text-muted mt-3 px-3 pb-2 text-[10px] font-extrabold tracking-[0.15em] uppercase">Courses</p>
          {courses.slice(0, 2).map((course) => (
            <Link href={`/courses/${course.id}`} onClick={onClose} key={course.id} className="flex items-center gap-3 rounded-2xl p-3 hover:bg-muted">
              <span className="grid size-10 place-items-center rounded-xl bg-blue-500/10 text-blue-600"><BookOpen className="size-5" /></span>
              <span><span className="block text-sm font-bold">{course.course_name}</span><span className="text-muted text-xs">{course.course_code} · {course.note_count} notes</span></span>
            </Link>
          ))}
        </div>
        <div className="text-muted flex items-center justify-between border-t border-subtle bg-muted/40 px-5 py-3 text-[10px] font-semibold">
          <span>Press ESC to close</span>
          <span>Search is permission-aware</span>
        </div>
      </div>
    </div>
  );
}
