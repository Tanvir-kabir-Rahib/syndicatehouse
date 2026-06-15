import Link from "next/link";
import { BookOpenCheck } from "lucide-react";

export function Logo({ compact = false, href = "/" }: { compact?: boolean; href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-[14px] bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_8px_20px_rgba(16,185,129,.24)]">
        <BookOpenCheck className="size-5" strokeWidth={2.3} />
      </span>
      {!compact ? (
        <span>
          <span className="font-display block text-[15px] font-extrabold leading-4">Syndicate</span>
          <span className="text-muted text-[10px] font-bold tracking-[0.19em] uppercase">House</span>
        </span>
      ) : null}
    </Link>
  );
}
