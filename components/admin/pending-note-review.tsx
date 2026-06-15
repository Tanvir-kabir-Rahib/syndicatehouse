"use client";

import { Check, Eye, FileText, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Note } from "@/types/database";
import { formatFileSize, formatRelativeDate, titleCase } from "@/lib/utils";
import { reviewNoteAction } from "@/app/(platform)/admin/actions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/ui/avatar";

export function PendingNoteReview({ initialNotes }: { initialNotes: Note[] }) {
  const [pending, setPending] = useState(initialNotes);

  async function review(note: Note, decision: "approved" | "rejected") {
    const result = await reviewNoteAction(note.id, decision);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    setPending(pending.filter((item) => item.id !== note.id));
    toast.success(decision === "approved" ? "Note approved and published" : "Note rejected");
  }

  if (!pending.length) return <div className="surface flex min-h-80 flex-col items-center justify-center rounded-3xl text-center"><span className="grid size-16 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600"><Check className="size-7" /></span><h2 className="font-display mt-5 text-xl font-extrabold">Review queue cleared</h2><p className="text-muted mt-2 text-xs">There are no pending uploads right now.</p></div>;

  return (
    <div className="space-y-3">
      {pending.map((note) => (
        <article className="surface flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center" key={note.id}>
          <div className="grid h-24 w-full shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-500/15 to-orange-500/5 text-amber-600 sm:w-24"><FileText className="size-8" /></div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2"><Badge tone="amber">Pending</Badge><Badge>{note.course_code}</Badge><Badge tone="blue">{titleCase(note.note_type)}</Badge></div>
            <h3 className="font-display mt-2 truncate text-base font-extrabold">{note.title}</h3>
            <p className="text-muted mt-1 line-clamp-1 text-[11px]">{note.description}</p>
            <div className="text-muted mt-3 flex flex-wrap items-center gap-3 text-[9px] font-semibold"><span className="flex items-center gap-1.5"><UserAvatar name={note.uploader_name} size="sm" className="!size-5 !rounded-md !text-[7px]" /> {note.uploader_name}</span><span>{note.batch}</span><span>{formatFileSize(note.file_size)}</span><span>{formatRelativeDate(note.created_at)}</span></div>
          </div>
          <div className="flex shrink-0 gap-2 sm:flex-col">
            <Button size="sm" variant="outline" className="flex-1"><Eye className="size-3.5" /> Preview</Button>
            <Button size="sm" className="flex-1" onClick={() => review(note, "approved")}><Check className="size-3.5" /> Approve</Button>
            <Button size="sm" variant="danger" className="flex-1" onClick={() => review(note, "rejected")}><X className="size-3.5" /> Reject</Button>
          </div>
        </article>
      ))}
    </div>
  );
}
