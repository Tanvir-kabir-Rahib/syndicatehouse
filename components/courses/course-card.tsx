import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock3, FileText, Users } from "lucide-react";
import type { Course } from "@/types/database";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/courses/${course.id}`} className="surface group relative overflow-hidden rounded-3xl p-5 hover:-translate-y-1 hover:border-emerald-500/20 hover:shadow-xl">
      <span className="absolute right-5 top-5 grid size-9 place-items-center rounded-xl bg-muted text-muted group-hover:bg-emerald-500 group-hover:text-white">
        <ArrowUpRight className="size-4" />
      </span>
      <div className="grid size-13 place-items-center rounded-2xl text-white shadow-lg" style={{ background: `linear-gradient(145deg, ${course.color}, color-mix(in srgb, ${course.color} 65%, #09291e))` }}>
        <BookOpen className="size-6" />
      </div>
      <p className="text-muted mt-6 text-[10px] font-extrabold tracking-[0.15em] uppercase">{course.course_code} · Semester {course.semester}</p>
      <h3 className="font-display mt-1 text-lg font-extrabold">{course.course_name}</h3>
      <p className="text-muted mt-1 text-xs">{course.department}</p>
      <div className="mt-6 flex items-center gap-4 border-t border-subtle pt-4 text-[10px] font-bold text-muted">
        <span className="flex items-center gap-1.5"><FileText className="size-3.5" /> {course.note_count} notes</span>
        <span className="flex items-center gap-1.5"><Users className="size-3.5" /> {Math.max(course.note_count * 3, 42)}</span>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
        <Clock3 className="size-3.5" />
        {course.activity}
      </div>
    </Link>
  );
}
