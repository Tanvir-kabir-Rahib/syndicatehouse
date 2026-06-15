import { GraduationCap, Layers3 } from "lucide-react";
import { courses, departments } from "@/lib/demo-data";
import { CourseCard } from "@/components/courses/course-card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <div className="space-y-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-emerald-600">
          <GraduationCap className="size-4" />
          <span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Academic spaces</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Explore courses</h1>
        <p className="text-muted mt-2 max-w-2xl text-sm">Organized spaces for course notes, questions, references, and student discussion.</p>
      </div>

      <div className="surface flex gap-2 overflow-x-auto rounded-2xl p-2">
        <button className="shrink-0 rounded-xl bg-[#0d9f6e] px-4 py-2.5 text-xs font-bold text-white">All courses</button>
        {departments.slice(0, 4).map((department) => (
          <button key={department.id} className="text-muted shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold hover:bg-muted hover:text-[var(--foreground)]">
            {department.short_code}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers3 className="text-muted size-4" />
          <p className="text-sm font-bold">All active courses</p>
          <Badge>{courses.length}</Badge>
        </div>
        <p className="text-muted text-xs">Semester 1–8</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => <CourseCard course={course} key={course.id} />)}
      </div>
    </div>
  );
}
