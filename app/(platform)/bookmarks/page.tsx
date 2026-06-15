import { Bookmark } from "lucide-react";
import { notes } from "@/lib/demo-data";
import { NoteCard } from "@/components/notes/note-card";

export const metadata = { title: "Bookmarks" };

export default function BookmarksPage() {
  const bookmarked = notes.filter((note) => note.status === "approved").slice(0, 4);
  return (
    <div className="space-y-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-emerald-600"><Bookmark className="size-4" /><span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Your reading list</span></div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Saved notes</h1>
        <p className="text-muted mt-2 text-sm">Resources you bookmarked for quick access later.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{bookmarked.map((note) => <NoteCard note={note} key={note.id} />)}</div>
    </div>
  );
}
