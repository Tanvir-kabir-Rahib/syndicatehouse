"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

export function TagInput({ value, onChange }: { value: string[]; onChange: (tags: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const tag = draft.trim();
    if (!tag || value.includes(tag) || value.length >= 6) return;
    onChange([...value, tag]);
    setDraft("");
  };
  return (
    <div className="rounded-xl border border-subtle bg-[var(--card-solid)] p-2 shadow-sm focus-within:border-emerald-500/50 focus-within:ring-4 focus-within:ring-emerald-500/10">
      <div className="flex flex-wrap gap-1.5">
        {value.map((tag) => <span key={tag} className="flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">{tag}<button type="button" onClick={() => onChange(value.filter((item) => item !== tag))}><X className="size-3" /></button></span>)}
        <span className="flex min-w-32 flex-1 items-center">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                add();
              }
            }}
            className="h-8 w-full bg-transparent px-2 text-xs outline-none placeholder:text-[var(--muted)]"
            placeholder={value.length ? "Add another..." : "Type and press Enter"}
          />
          {draft ? <button type="button" onClick={add} className="text-muted p-1 hover:text-emerald-600"><Plus className="size-4" /></button> : null}
        </span>
      </div>
    </div>
  );
}
