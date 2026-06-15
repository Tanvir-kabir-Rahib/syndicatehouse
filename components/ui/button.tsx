import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#0d9f6e] text-white shadow-[0_8px_24px_rgba(13,159,110,.22)] hover:-translate-y-0.5 hover:bg-[#0b8c61] hover:shadow-[0_12px_28px_rgba(13,159,110,.28)]",
        secondary: "bg-muted text-[var(--foreground)] hover:bg-[color-mix(in_srgb,var(--muted-bg)_75%,var(--primary)_12%)]",
        outline: "border border-subtle bg-transparent text-[var(--foreground)] hover:bg-muted",
        ghost: "text-muted hover:bg-muted hover:text-[var(--foreground)]",
        danger: "bg-red-500/10 text-red-600 hover:bg-red-500/16 dark:text-red-400",
        dark: "bg-[#0d2922] text-white shadow-lg hover:-translate-y-0.5 hover:bg-[#153a30] dark:bg-white dark:text-[#10231d]",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        default: "h-11 px-5",
        lg: "h-13 rounded-2xl px-6 text-[15px]",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
