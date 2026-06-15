import Link from "next/link";
import { ArrowLeft, MailPlus, ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

export const metadata = { title: "Access denied" };

export default function AccessDeniedPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      <div className="dot-grid absolute inset-0 opacity-30" />
      <div className="absolute left-1/2 top-1/4 size-[34rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[100px]" />
      <div className="relative w-full max-w-lg text-center">
        <div className="mb-10 flex justify-center"><Logo /></div>
        <div className="surface rounded-[32px] p-7 sm:p-10">
          <span className="mx-auto grid size-20 place-items-center rounded-3xl bg-red-500/8 text-red-500 ring-1 ring-red-500/10">
            <ShieldX className="size-9" />
          </span>
          <p className="mt-6 text-[10px] font-extrabold tracking-[0.16em] text-red-500 uppercase">Access not approved</p>
          <h1 className="font-display mt-2 text-3xl font-extrabold">This workspace is invitation-only.</h1>
          <p className="text-muted mx-auto mt-4 max-w-md text-sm leading-6">Your email is not currently on the Syndicate House access list. Ask your batch representative or an administrator to approve it.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild><a href="mailto:admin@example.com?subject=Syndicate House access request"><MailPlus className="size-4" /> Request access</a></Button>
            <Button asChild variant="outline"><Link href="/login"><ArrowLeft className="size-4" /> Try another email</Link></Button>
          </div>
        </div>
        <p className="text-muted mt-5 text-[10px]">No account was created and no personal information was retained.</p>
      </div>
    </main>
  );
}
