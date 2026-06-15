import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  FileCheck2,
  Flame,
  Plus,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { announcements, courses, notes } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NoteCard } from "@/components/notes/note-card";
import { CourseCard } from "@/components/courses/course-card";
import { StatCard } from "@/components/dashboard/stat-card";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const approvedNotes = notes.filter((note) => note.status === "approved");
  const announcementTones = {
    emerald: "bg-emerald-500 ring-emerald-500/10",
    blue: "bg-blue-500 ring-blue-500/10",
    violet: "bg-violet-500 ring-violet-500/10",
  } as const;
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[28px] bg-[#0c2c25] px-6 py-7 text-white shadow-[0_22px_70px_rgba(3,39,28,.2)] sm:px-8 lg:px-10 lg:py-9">
        <div className="dot-grid absolute inset-0 opacity-15" />
        <div className="absolute -right-16 -top-24 size-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute bottom-0 right-[22%] size-40 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Badge className="bg-white/10 text-emerald-200" tone="green"><Sparkles className="size-3" /> Good morning, Tanvir</Badge>
            <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Everything you need for a stronger semester.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50/70">Your ME-2024 workspace has 8 new resources and 3 active discussions since your last visit.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-[#0c2c25] shadow-xl hover:bg-emerald-50">
              <Link href="/upload"><UploadCloud className="size-4" /> Upload note</Link>
            </Button>
            <Button asChild size="lg" className="border-white/15 bg-white/8 text-white shadow-none hover:bg-white/14" variant="outline">
              <Link href="/library">Browse library <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Available notes" value="1,284" detail="84 added this month" icon={FileCheck2} tone="green" />
        <StatCard label="My courses" value="6" detail="2 active today" icon={BookOpen} tone="blue" />
        <StatCard label="Saved resources" value="12" detail="3 read this week" icon={Bookmark} tone="violet" />
        <StatCard label="Contribution score" value="248" detail="Top 12% of ME-2024" icon={Flame} tone="amber" />
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-muted text-[10px] font-extrabold tracking-[0.16em] uppercase">Picked for you</p>
            <h2 className="font-display mt-1 text-2xl font-extrabold">Recent uploads</h2>
          </div>
          <Button asChild variant="ghost" size="sm"><Link href="/library">View all <ArrowRight className="size-3.5" /></Link></Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {approvedNotes.slice(0, 3).map((note) => <NoteCard note={note} key={note.id} />)}
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-muted text-[10px] font-extrabold tracking-[0.16em] uppercase">Your spaces</p>
              <h2 className="font-display mt-1 text-2xl font-extrabold">Current courses</h2>
            </div>
            <Button asChild variant="ghost" size="sm"><Link href="/courses">All courses <ArrowRight className="size-3.5" /></Link></Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {courses.slice(0, 4).map((course) => <CourseCard course={course} key={course.id} />)}
          </div>
        </section>

        <aside>
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="text-muted text-[10px] font-extrabold tracking-[0.16em] uppercase">Notice board</p>
              <h2 className="font-display mt-1 text-2xl font-extrabold">Announcements</h2>
            </div>
          </div>
          <div className="surface rounded-3xl p-2">
            {announcements.map((announcement, index) => (
              <div key={announcement.id} className={`flex gap-3 rounded-2xl p-4 ${index !== announcements.length - 1 ? "border-b border-subtle" : ""}`}>
                <span className={`mt-1 size-2 shrink-0 rounded-full ring-4 ${announcementTones[announcement.tone as keyof typeof announcementTones]}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-bold leading-5">{announcement.title}</h3>
                    <span className="text-muted shrink-0 text-[9px] font-semibold">{announcement.date}</span>
                  </div>
                  <p className="text-muted mt-1 text-[11px] leading-5">{announcement.body}</p>
                </div>
              </div>
            ))}
            <Button variant="secondary" className="mt-1 w-full"><Plus className="size-4" /> View notice board</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
