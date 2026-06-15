import { cn } from "@/lib/utils";

export function LoadingSkeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse-soft rounded-xl bg-muted", className)} />;
}

export function CardSkeleton() {
  return (
    <div className="surface rounded-3xl p-5">
      <LoadingSkeleton className="h-40 w-full" />
      <LoadingSkeleton className="mt-5 h-4 w-2/3" />
      <LoadingSkeleton className="mt-3 h-3 w-full" />
      <LoadingSkeleton className="mt-2 h-3 w-4/5" />
    </div>
  );
}
