import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: { label: string; onClick?: () => void };
}) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-subtle bg-[var(--card)] px-6 text-center">
      <div className="mb-5 grid size-16 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600">
        <Icon className="size-7" />
      </div>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="text-muted mt-2 max-w-md text-sm leading-6">{description}</p>
      {action ? <Button className="mt-5" onClick={action.onClick}>{action.label}</Button> : null}
    </div>
  );
}
