import Link from "next/link";
import { ArrowLeft, CheckCircle2, LockKeyhole, Sparkles } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";
import { Logo } from "@/components/layout/logo";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { isDemoMode } from "@/lib/supabase/config";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-[#09291f] p-12 text-white lg:flex lg:flex-col">
        <div className="dot-grid absolute inset-0 opacity-10" />
        <div className="absolute -left-24 top-1/4 size-96 rounded-full bg-emerald-400/18 blur-[100px]" />
        <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-cyan-400/12 blur-[90px]" />
        <div className="relative">
          <Logo />
        </div>
        <div className="relative my-auto max-w-xl">
          <Badge className="bg-white/10 text-emerald-200"><Sparkles className="size-3" /> Private academic workspace</Badge>
          <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.08]">The notes you need, from the people you trust.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-emerald-50/65">One beautifully organized home for verified IUT course materials, collaborative discussion, and batch-specific knowledge.</p>
          <div className="mt-9 grid max-w-lg grid-cols-2 gap-3">
            {["Moderator-reviewed uploads", "Private signed file links", "Batch-aware access", "Real student discussions"].map((feature) => (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-50/80" key={feature}>
                <CheckCircle2 className="size-4 text-emerald-400" />
                {feature}
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-[10px] text-emerald-50/35">Built for Islamic University of Technology · Gazipur, Bangladesh</p>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-5 py-12">
        <div className="absolute left-5 top-5 sm:left-8 sm:top-8">
          <Link href="/" className="text-muted flex items-center gap-2 text-xs font-bold hover:text-[var(--foreground)]"><ArrowLeft className="size-4" /> Back home</Link>
        </div>
        <div className="absolute right-5 top-4 sm:right-8 sm:top-6"><ThemeToggle /></div>
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600"><LockKeyhole className="size-5" /></span>
          <h2 className="font-display text-3xl font-extrabold">Welcome back</h2>
          <p className="text-muted mt-2 text-sm leading-6">Sign in with the email your batch administrator approved.</p>
          <div className="surface mt-8 rounded-3xl p-5 sm:p-7">
            <LoginForm demoMode={isDemoMode} />
          </div>
          {isDemoMode ? (
            <div className="mt-5 rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/5 p-4 text-center">
              <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">Preview mode</p>
              <p className="text-muted mt-1 text-[10px]">Use <strong>student@example.com</strong> or <strong>admin@example.com</strong> with any 6+ character password.</p>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
