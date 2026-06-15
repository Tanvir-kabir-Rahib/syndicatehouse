import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, CalendarDays, Download, Eye, FileText, ShieldCheck, ThumbsUp, UserRound } from "lucide-react";
import { getNoteById, getNoteComments, getSignedNoteUrl, listApprovedNotes } from "@/lib/data/notes";
import { formatFileSize, formatRelativeDate, titleCase } from "@/lib/utils";
import { PDFViewer } from "@/components/notes/pdf-viewer";
import { CommentSection } from "@/components/comments/comment-section";
import { NoteCard } from "@/components/notes/note-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/ui/avatar";

export default async function NoteDetailPage({ params }: { params: Promise<{ noteId: string }> }) {
  const { noteId } = await params;
  const note = await getNoteById(noteId);
  if (!note) notFound();
  const [allNotes, noteComments, signedUrl] = await Promise.all([
    listApprovedNotes(),
    getNoteComments(note.id),
    getSignedNoteUrl(note.file_path),
  ]);
  const related = allNotes.filter((item) => item.id !== note.id && (item.course_id === note.course_id || item.department === note.department)).slice(0, 3);

  return (
    <div className="space-y-7">
      <Link href="/library" className="text-muted inline-flex items-center gap-2 text-xs font-bold hover:text-[var(--foreground)]"><ArrowLeft className="size-4" /> Back to library</Link>
      <div className="grid gap-7 2xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-7">
          <section>
            <div className="flex flex-wrap items-center gap-2"><Badge tone="green">{note.course_code}</Badge><Badge tone="blue">{titleCase(note.note_type)}</Badge><Badge>{note.batch}</Badge></div>
            <h1 className="font-display mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl">{note.title}</h1>
            <p className="text-muted mt-3 max-w-3xl text-sm leading-6">{note.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2"><UserAvatar name={note.uploader_name} size="sm" /><div><p className="text-[11px] font-bold">{note.uploader_name}</p><p className="text-muted text-[9px]">Uploaded {formatRelativeDate(note.created_at)}</p></div></div>
              <div className="h-8 w-px bg-[var(--border)]" />
              <div className="text-muted flex gap-4 text-[10px] font-bold"><span className="flex items-center gap-1"><Eye className="size-3.5" /> {note.views.toLocaleString()}</span><span className="flex items-center gap-1"><Download className="size-3.5" /> {note.downloads}</span><span className="flex items-center gap-1"><ThumbsUp className="size-3.5" /> {note.votes}</span></div>
            </div>
          </section>
          <PDFViewer title={note.title} url={signedUrl} />
          <CommentSection noteId={note.id} initialData={noteComments} />
        </div>

        <aside className="space-y-4 2xl:sticky 2xl:top-24 2xl:h-fit">
          <div className="surface rounded-3xl p-5">
            <div className="flex gap-2">{signedUrl ? <Button asChild className="flex-1"><a href={signedUrl} target="_blank" rel="noreferrer"><Download className="size-4" /> Download</a></Button> : <Button className="flex-1"><Download className="size-4" /> Download</Button>}<Button variant="outline" size="icon"><Bookmark className="size-4" /></Button><Button variant="outline" size="icon"><ThumbsUp className="size-4" /></Button></div>
            <div className="mt-5 space-y-4 border-t border-subtle pt-5">
              <Meta icon={FileText} label="File" value={`${formatFileSize(note.file_size)} · PDF`} />
              <Meta icon={CalendarDays} label="Semester" value={`Semester ${note.semester}`} />
              <Meta icon={UserRound} label="Teacher" value={note.teacher_name} />
              <Meta icon={ShieldCheck} label="Visibility" value={`${titleCase(note.visibility)} members`} />
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-subtle pt-5">{note.tags.map((tag) => <Badge key={tag}>{tag}</Badge>)}</div>
          </div>
          <div className="rounded-3xl border border-emerald-500/15 bg-emerald-500/7 p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300"><ShieldCheck className="size-4" /> Approved resource</div>
            <p className="text-muted mt-2 text-[10px] leading-5">A moderator reviewed this file and its metadata. Report anything that looks inaccurate or unsafe.</p>
          </div>
        </aside>
      </div>

      {related.length ? <section><p className="text-muted text-[10px] font-extrabold tracking-[0.15em] uppercase">Keep learning</p><h2 className="font-display mt-1 text-2xl font-extrabold">Related notes</h2><div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{related.map((item) => <NoteCard note={item} key={item.id} />)}</div></section> : null}
    </div>
  );
}

function Meta({ icon: Icon, label, value }: { icon: typeof FileText; label: string; value: string }) {
  return <div className="flex items-start gap-3"><Icon className="text-muted mt-0.5 size-4" /><div><p className="text-muted text-[9px] font-bold uppercase">{label}</p><p className="mt-0.5 text-[11px] font-semibold">{value}</p></div></div>;
}
