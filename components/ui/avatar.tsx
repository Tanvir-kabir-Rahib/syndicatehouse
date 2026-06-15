import { initials } from "@/lib/utils";

const colors = [
  "from-emerald-500 to-teal-600",
  "from-blue-500 to-cyan-600",
  "from-violet-500 to-indigo-600",
  "from-orange-400 to-rose-500",
];

export function UserAvatar({
  name,
  size = "md",
  className = "",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const color = colors[name.length % colors.length];
  const dimensions = size === "sm" ? "size-8 text-[10px]" : size === "lg" ? "size-12 text-sm" : "size-10 text-xs";
  return (
    <span
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} ${dimensions} font-extrabold text-white shadow-sm ${className}`}
    >
      {initials(name)}
    </span>
  );
}
