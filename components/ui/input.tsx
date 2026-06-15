import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "h-12 w-full rounded-xl border border-subtle bg-[var(--card-solid)] px-4 text-sm text-[var(--foreground)] shadow-sm outline-none placeholder:text-[color-mix(in_srgb,var(--muted)_75%,transparent)] focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-28 w-full resize-y rounded-xl border border-subtle bg-[var(--card-solid)] px-4 py-3 text-sm text-[var(--foreground)] shadow-sm outline-none placeholder:text-[color-mix(in_srgb,var(--muted)_75%,transparent)] focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
