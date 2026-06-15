"use client";

import { useActionState } from "react";
import { AlertCircle, ArrowRight, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { signInAction, type LoginState } from "@/app/login/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const initialState: LoginState = {};

export function LoginForm({ demoMode }: { demoMode: boolean }) {
  const [state, action, pending] = useActionState(signInAction, initialState);
  return (
    <form action={action} className="space-y-5">
      {state.error ? (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/15 bg-red-500/8 p-3 text-xs text-red-700 dark:text-red-300">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </div>
      ) : null}
      <label className="block">
        <span className="mb-2 block text-xs font-bold">Approved email address</span>
        <span className="relative block">
          <Mail className="text-muted absolute left-4 top-1/2 size-4 -translate-y-1/2" />
          <Input name="email" type="email" autoComplete="email" defaultValue={state.fields?.email ?? (demoMode ? "student@example.com" : "")} className="pl-11" placeholder="you@iut-dhaka.edu" required />
        </span>
      </label>
      <label className="block">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold">Password</span>
          <button type="button" className="text-[10px] font-bold text-emerald-600 hover:underline">Forgot password?</button>
        </div>
        <span className="relative block">
          <LockKeyhole className="text-muted absolute left-4 top-1/2 size-4 -translate-y-1/2" />
          <Input name="password" type="password" autoComplete="current-password" defaultValue={demoMode ? "password" : ""} className="pl-11" placeholder="••••••••" required />
        </span>
      </label>
      <Button disabled={pending} type="submit" size="lg" className="w-full">
        {pending ? "Verifying access..." : "Sign in securely"}
        {!pending ? <ArrowRight className="size-4" /> : null}
      </Button>
      <p className="text-muted flex items-center justify-center gap-1.5 text-center text-[10px]">
        <ShieldCheck className="size-3.5 text-emerald-600" />
        Access is limited to administrator-approved members
      </p>
    </form>
  );
}
