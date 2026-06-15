import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CalendarDays, FileText, Plus, Users } from "lucide-react";
import { courses, notes } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NoteCard } from "@/components/notes/note-card";

export default async function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = courses.find((item) => item.id === courseId);
  if (!course) notFound();
  const courseNotes = notes.filter((note) => note.course_id === course.id && note.status === "approved");

  return (
    <div className="space-y-7">
      <Link href="/courses" className="text-muted inline-flex items-center gap-2 text-xs font-bold hover:text-[var(--foreground)]"><ArrowLeft className="size-4" /> All courses</Link>
      <section className="relative overflow-hidden rounded-[30px] bg-[#0d2b24] p-6 text-white sm:p-8">
        <div className="dot-grid absolute inset-0 opacity-10" />
        <div className="absolute -right-10 -top-20 size-72 rounded-full opacity-30 blur-3xl" style={{ background: course.color }} />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="bg-white/10 text-white/75">{course.course_code} · Semester {course.semester}</Badge>
            <h1 className="font-display mt-4 text-3xl font-extrabold sm:text-4xl">{course.course_name}</h1>
            <p className="mt-2 text-sm text-white/55">{course.department}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-[10px] font-semibold text-white/55">
              <span className="flex items-center gap-1.5"><FileText className="size-3.5" /> {course.note_count} notes</span>
              <span className="flex items-center gap-1.5"><Users className="size-3.5" /> {course.note_count * 3} students</span>
              <span className="flex items-center gap-1.5"><CalendarDays className="size-3.5" /> {course.activity}</span>
            </div>
          </div>
          <Button asChild className="bg-white text-[#0d2b24] hover:bg-emerald-50"><Link href={`/upload?course=${course.id}`}><Plus className="size-4" /> Add a note</Link></Button>
        </div>
      </section>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-muted text-[10px] font-extrabold tracking-[0.15em] uppercase">Course library</p><h2 className="font-display mt-1 text-2xl font-extrabold">Latest resources</h2></div>
        <div className="surface flex rounded-xl p-1 text-xs font-bold"><button className="rounded-lg bg-muted px-4 py-2">All notes</button><button className="text-muted rounded-lg px-4 py-2">Popular</button><button className="text-muted rounded-lg px-4 py-2">Discussion</button></div>
      </div>

      {courseNotes.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{courseNotes.map((note) => <NoteCard note={note} key={note.id} />)}</div> : (
        <div className="surface flex min-h-72 flex-col items-center justify-center rounded-3xl text-center"><BookOpen className="text-muted size-8" /><h3 className="mt-4 font-bold">No approved notes yet</h3><p className="text-muted mt-2 text-xs">Be the first to contribute to this course.</p></div>
      )}
    </div>
  );
}
