"use client";

import { BookOpenCheck, LibraryBig } from "lucide-react";
import { useMemo, useState } from "react";
import type { Note } from "@/types/database";
import { NoteCard } from "@/components/notes/note-card";
import { SearchAndFilters, type FilterState } from "@/components/notes/search-and-filters";
import { EmptyState } from "@/components/ui/empty-state";

export function LibraryClient({ notes }: { notes: Note[] }) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    department: "all",
    type: "all",
    sort: "newest",
    view: "grid",
  });

  const results = useMemo(() => {
    const filtered = notes.filter((note) => {
      const haystack = `${note.title} ${note.description} ${note.course_name} ${note.course_code} ${note.tags.join(" ")} ${note.uploader_name}`.toLowerCase();
      return (
        haystack.includes(filters.search.toLowerCase()) &&
        (filters.department === "all" || note.department === filters.department) &&
        (filters.type === "all" || note.note_type === filters.type)
      );
    });
    return filtered.sort((a, b) => {
      if (filters.sort === "popular") return b.views - a.views;
      if (filters.sort === "downloads") return b.downloads - a.downloads;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [filters, notes]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-emerald-600">
            <LibraryBig className="size-4" />
            <span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Verified resources</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Notes library</h1>
          <p className="text-muted mt-2 max-w-2xl text-sm">Search across approved notes, references, previous questions, and course materials.</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-500/8 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300">
          <BookOpenCheck className="size-5" />
          <span><strong className="block">{notes.length.toLocaleString()} resources</strong><span className="text-[10px] opacity-75">Reviewed by your community</span></span>
        </div>
      </div>

      <SearchAndFilters filters={filters} onChange={setFilters} resultCount={results.length} />

      {results.length ? (
        <div className={filters.view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : "space-y-2"}>
          {results.map((note) => <NoteCard note={note} key={note.id} compact={filters.view === "list"} />)}
        </div>
      ) : (
        <EmptyState
          icon={LibraryBig}
          title="No notes match those filters"
          description="Try a broader keyword or clear one of the active filters. New approved resources appear here automatically."
        />
      )}
    </div>
  );
}
