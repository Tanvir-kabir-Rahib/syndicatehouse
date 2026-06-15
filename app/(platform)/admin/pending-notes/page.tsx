import { FileClock } from "lucide-react";
import { listPendingNotes } from "@/lib/data/notes";
import { AdminNav } from "@/components/admin/admin-nav";
import { PendingNoteReview } from "@/components/admin/pending-note-review";

export const metadata = { title: "Pending notes" };

export default async function PendingNotesPage() {
  const pending = await listPendingNotes();
  return (
    <div className="space-y-7">
      <div><div className="mb-2 flex items-center gap-2 text-amber-600"><FileClock className="size-4" /><span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Moderation queue</span></div><h1 className="font-display text-3xl font-extrabold sm:text-4xl">Pending notes</h1><p className="text-muted mt-2 text-sm">Preview files, verify metadata, and approve or reject community uploads.</p></div>
      <AdminNav />
      <PendingNoteReview initialNotes={pending} />
    </div>
  );
}
