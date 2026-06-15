"use client";

import { Filter, Grid2X2, List, Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface FilterState {
  search: string;
  department: string;
  type: string;
  sort: string;
  view: "grid" | "list";
}

export function SearchAndFilters({
  filters,
  onChange,
  resultCount,
}: {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  resultCount: number;
}) {
  const hasFilters = filters.search || filters.department !== "all" || filters.type !== "all";
  const update = (key: keyof FilterState, value: string) => onChange({ ...filters, [key]: value });

  return (
    <div className="surface rounded-2xl p-3">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search className="text-muted absolute left-3.5 top-1/2 size-4 -translate-y-1/2" />
          <Input
            className="h-11 border-0 bg-muted pl-10 shadow-none"
            placeholder="Search by title, course, topic, or uploader..."
            value={filters.search}
            onChange={(event) => update("search", event.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <label className="relative">
            <Filter className="text-muted pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2" />
            <select
              aria-label="Department"
              value={filters.department}
              onChange={(event) => update("department", event.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-subtle bg-[var(--card-solid)] pl-9 pr-8 text-xs font-semibold outline-none sm:w-42"
            >
              <option value="all">All departments</option>
              <option value="Mechanical Engineering">Mechanical</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical & Electronic">Electrical</option>
              <option value="Common Core">Common Core</option>
            </select>
          </label>
          <label className="relative">
            <SlidersHorizontal className="text-muted pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2" />
            <select
              aria-label="Note type"
              value={filters.type}
              onChange={(event) => update("type", event.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-subtle bg-[var(--card-solid)] pl-9 pr-8 text-xs font-semibold outline-none sm:w-38"
            >
              <option value="all">All types</option>
              <option value="lecture">Lectures</option>
              <option value="assignment">Assignments</option>
              <option value="previous_question">Questions</option>
              <option value="reference">References</option>
            </select>
          </label>
          <select
            aria-label="Sort notes"
            value={filters.sort}
            onChange={(event) => update("sort", event.target.value)}
            className="h-11 rounded-xl border border-subtle bg-[var(--card-solid)] px-3 text-xs font-semibold outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="popular">Most viewed</option>
            <option value="downloads">Most downloaded</option>
          </select>
          <div className="flex rounded-xl border border-subtle bg-[var(--card-solid)] p-1">
            <button
              aria-label="Grid view"
              onClick={() => update("view", "grid")}
              className={cn("grid size-8 place-items-center rounded-lg", filters.view === "grid" ? "bg-muted text-emerald-600" : "text-muted")}
            >
              <Grid2X2 className="size-4" />
            </button>
            <button
              aria-label="List view"
              onClick={() => update("view", "list")}
              className={cn("grid size-8 place-items-center rounded-lg", filters.view === "list" ? "bg-muted text-emerald-600" : "text-muted")}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="text-muted mt-3 flex items-center justify-between px-1 text-[11px] font-semibold">
        <span>{resultCount} approved resources</span>
        {hasFilters ? (
          <Button
            variant="ghost"
            size="sm"
            className="h-7"
            onClick={() => onChange({ search: "", department: "all", type: "all", sort: "newest", view: filters.view })}
          >
            <X className="size-3" /> Clear filters
          </Button>
        ) : <span>Private, verified library</span>}
      </div>
    </div>
  );
}
