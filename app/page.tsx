import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  FileSearch,
  FolderLock,
  Layers3,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Users,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const features = [
  { icon: FileSearch, title: "Find the right note fast", description: "Search by course, teacher, semester, type, tag, or topic across one organized library.", style: "bg-emerald-500/10 text-emerald-600" },
  { icon: UploadCloud, title: "Share with confidence", description: "Upload PDFs through a guided flow. Every resource is reviewed before it reaches students.", style: "bg-blue-500/10 text-blue-600" },
  { icon: MessageSquareText, title: "Learn in context", description: "Ask questions, clarify a derivation, and leave useful context directly beside each note.", style: "bg-violet-500/10 text-violet-600" },
];

export default function LandingPage() {
  return (
    <main className="overflow-hidden">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-subtle bg-[color-mix(in_srgb,var(--background)_82%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center px-5 sm:px-8">
          <Logo />
          <div className="ml-auto hidden items-center gap-7 text-xs font-bold text-muted md:flex">
            <a href="#features" className="hover:text-[var(--foreground)]">Features</a>
            <a href="#security" className="hover:text-[var(--foreground)]">Security</a>
            <a href="#experience" className="hover:text-[var(--foreground)]">Experience</a>
          </div>
          <div className="ml-auto flex items-center gap-2 md:ml-7">
            <ThemeToggle />
            <Button asChild size="sm"><Link href="/login">Sign in <ArrowRight className="size-3.5" /></Link></Button>
          </div>
        </div>
      </nav>

      <section className="relative px-5 pb-24 pt-36 sm:px-8 sm:pt-44 lg:pb-32">
        <div className="absolute left-[8%] top-28 size-72 rounded-full bg-emerald-400/12 blur-[100px]" />
        <div className="absolute right-[7%] top-36 size-80 rounded-full bg-cyan-400/10 blur-[110px]" />
        <div className="dot-grid absolute inset-x-0 top-0 h-[48rem] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl text-center">
          <Badge tone="green"><Sparkles className="size-3" /> Built exclusively for the IUT community</Badge>
          <h1 className="font-display mx-auto mt-7 max-w-5xl text-5xl font-extrabold leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[78px]">
            Your academic knowledge,
            <span className="gradient-text block">beautifully organized.</span>
          </h1>
          <p className="text-muted mx-auto mt-7 max-w-2xl text-base leading-7 sm:text-lg">A private, moderator-reviewed workspace where IUT students discover notes, exchange context, and move through every semester together.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg"><Link href="/login">Enter your workspace <ArrowRight className="size-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><a href="#features">See how it works</a></Button>
          </div>
          <div className="text-muted mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] font-semibold">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="size-3.5 text-emerald-500" /> No public registration</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="size-3.5 text-emerald-500" /> Private file storage</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="size-3.5 text-emerald-500" /> Reviewed resources</span>
          </div>

          <div className="animate-float surface mx-auto mt-16 max-w-5xl rounded-[30px] p-2 shadow-[0_32px_90px_rgba(5,54,38,.14)] sm:p-3">
            <div className="overflow-hidden rounded-[22px] border border-subtle bg-[var(--card-solid)]">
              <div className="flex h-12 items-center gap-2 border-b border-subtle px-4">
                <span className="size-2.5 rounded-full bg-red-400" /><span className="size-2.5 rounded-full bg-amber-400" /><span className="size-2.5 rounded-full bg-emerald-400" />
                <div className="text-muted mx-auto flex h-7 w-64 items-center justify-center gap-2 rounded-lg bg-muted text-[9px]"><FolderLock className="size-3" /> syndicate.house/dashboard</div>
              </div>
              <div className="grid min-h-[430px] grid-cols-[60px_1fr] text-left sm:grid-cols-[180px_1fr]">
                <div className="border-r border-subtle bg-[#0c2922] p-3 text-white">
                  <div className="mb-7 flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-emerald-500"><BookOpenCheck className="size-4" /></span><span className="hidden text-[11px] font-bold sm:block">Syndicate House</span></div>
                  {["Overview", "Library", "Courses", "Bookmarks"].map((item, index) => <div key={item} className={`mb-1 rounded-lg px-2 py-2 text-[9px] ${index === 0 ? "bg-white/10 text-white" : "text-white/45"}`}>{item}</div>)}
                </div>
                <div className="bg-[var(--background)] p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div><p className="text-muted text-[8px] font-bold uppercase">Good morning, student</p><h3 className="font-display mt-1 text-lg font-extrabold sm:text-xl">Your semester at a glance</h3></div>
                    <span className="grid size-8 place-items-center rounded-lg bg-emerald-500 text-white"><Search className="size-3.5" /></span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {["1,284 Notes", "6 Courses", "12 Saved", "248 Points"].map((stat, index) => <div key={stat} className="surface rounded-xl p-3"><span className={`mb-4 block size-6 rounded-lg ${index === 0 ? "bg-emerald-500/15" : index === 1 ? "bg-blue-500/15" : index === 2 ? "bg-violet-500/15" : "bg-amber-500/15"}`} /><p className="text-[9px] font-bold">{stat}</p></div>)}
                  </div>
                  <p className="mt-5 text-[10px] font-extrabold">Recent uploads</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {["Fluid Mechanics", "Thermodynamics", "C Programming"].map((course, index) => (
                      <div key={course} className="surface overflow-hidden rounded-xl">
                        <div className={`h-20 ${index === 0 ? "bg-emerald-500/12" : index === 1 ? "bg-orange-500/12" : "bg-violet-500/12"} p-3`}><span className={`grid size-7 place-items-center rounded-lg text-white ${index === 0 ? "bg-emerald-500" : index === 1 ? "bg-orange-500" : "bg-violet-500"}`}><BookOpenCheck className="size-3.5" /></span></div>
                        <div className="p-3"><p className="text-[8px] font-bold">{course}</p><div className="mt-2 h-1 w-3/4 rounded-full bg-muted" /></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-extrabold tracking-[0.18em] text-emerald-600 uppercase">Built around how students learn</p>
            <h2 className="font-display mt-3 text-4xl font-extrabold sm:text-5xl">Less hunting. More understanding.</h2>
            <p className="text-muted mt-4 text-sm leading-7">The clarity of a knowledge base, the energy of a course channel, and the utility of a shared drive.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="surface rounded-[28px] p-7 hover:-translate-y-1 hover:shadow-xl">
                <span className={`grid size-12 place-items-center rounded-2xl ${feature.style}`}><feature.icon className="size-5" /></span>
                <h3 className="font-display mt-8 text-xl font-extrabold">{feature.title}</h3>
                <p className="text-muted mt-3 text-sm leading-6">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="px-5 py-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-[#09291f] px-7 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          <div className="dot-grid absolute inset-0 opacity-10" />
          <div className="absolute right-0 top-0 size-96 rounded-full bg-emerald-400/15 blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-center">
            <div>
              <Badge className="bg-white/10 text-emerald-200"><ShieldCheck className="size-3" /> Security by design</Badge>
              <h2 className="font-display mt-6 text-4xl font-extrabold sm:text-5xl">A private library, not another public file dump.</h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-emerald-50/65">Every account is approved, every file stays private, and database-level policies enforce who can see each batch, department, and course resource.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [FolderLock, "Private storage", "Time-limited signed file links"],
                [Users, "Approved people", "Whitelist-based membership"],
                [Layers3, "Scoped access", "Batch and department policies"],
                [ShieldCheck, "Audited actions", "Traceable moderation events"],
              ].map(([Icon, title, description]) => {
                const SecurityIcon = Icon as typeof ShieldCheck;
                return <div className="rounded-2xl border border-white/10 bg-white/6 p-5" key={String(title)}><SecurityIcon className="size-5 text-emerald-400" /><h3 className="mt-4 text-sm font-bold">{String(title)}</h3><p className="mt-1 text-[11px] leading-5 text-white/45">{String(description)}</p></div>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="px-5 py-24 text-center sm:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600"><BookOpenCheck className="size-6" /></span>
          <h2 className="font-display mt-6 text-4xl font-extrabold sm:text-5xl">Make the next batch stronger.</h2>
          <p className="text-muted mx-auto mt-4 max-w-xl text-sm leading-7">The best note you upload today may be the explanation someone needs next semester.</p>
          <Button asChild size="lg" className="mt-8"><Link href="/login">Join your approved workspace <ArrowRight className="size-4" /></Link></Button>
        </div>
      </section>

      <footer className="border-t border-subtle px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Logo />
          <p className="text-muted text-[10px]">© 2026 Syndicate House. Built for students, protected for the community.</p>
        </div>
      </footer>
    </main>
  );
}
