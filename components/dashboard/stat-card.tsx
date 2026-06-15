import type { LucideIcon } from "lucide-react";

const styles = {
  green: "bg-emerald-500/10 text-emerald-600",
  blue: "bg-blue-500/10 text-blue-600",
  violet: "bg-violet-500/10 text-violet-600",
  amber: "bg-amber-500/12 text-amber-600",
};

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone: keyof typeof styles;
}) {
  return (
    <div className="surface rounded-2xl p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted text-[11px] font-bold">{label}</p>
          <p className="font-display mt-2 text-2xl font-extrabold">{value}</p>
        </div>
        <span className={`grid size-10 place-items-center rounded-xl ${styles[tone]}`}><Icon className="size-5" /></span>
      </div>
      <p className="text-muted mt-3 text-[10px] font-semibold"><span className="text-emerald-600">↑</span> {detail}</p>
    </div>
  );
}
