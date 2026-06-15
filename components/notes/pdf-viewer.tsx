"use client";

import { ChevronLeft, ChevronRight, Download, Expand, FileText, LoaderCircle, Minus, Plus, RotateCw } from "lucide-react";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const RealPdfDocument = dynamic(
  () => import("@/components/notes/real-pdf-document").then((module) => module.RealPdfDocument),
  { ssr: false, loading: () => <div className="flex h-[680px] items-center justify-center"><LoaderCircle className="size-6 animate-spin text-emerald-500" /></div> },
);

export function PDFViewer({ url, title }: { url?: string | null; title: string }) {
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(url ? 1 : 18);
  const [scale, setScale] = useState(1);

  return (
    <div className="overflow-hidden rounded-3xl border border-subtle bg-[#202924] shadow-2xl">
      <div className="flex h-14 items-center gap-2 border-b border-white/8 bg-[#17201c] px-3 text-white sm:px-4">
        <div className="hidden min-w-0 flex-1 items-center gap-2 sm:flex">
          <FileText className="size-4 shrink-0 text-emerald-400" />
          <span className="truncate text-[11px] font-semibold text-white/70">{title}.pdf</span>
        </div>
        <div className="mx-auto flex items-center gap-1 rounded-xl bg-black/20 p-1 sm:mx-0">
          <button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(Math.max(1, page - 1))} className="rounded-lg p-2 text-white/65 hover:bg-white/8 disabled:opacity-25"><ChevronLeft className="size-4" /></button>
          <span className="min-w-16 text-center text-[10px] font-bold text-white/70">{page} / {pages}</span>
          <button aria-label="Next page" disabled={page >= pages} onClick={() => setPage(Math.min(pages, page + 1))} className="rounded-lg p-2 text-white/65 hover:bg-white/8 disabled:opacity-25"><ChevronRight className="size-4" /></button>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button aria-label="Zoom out" onClick={() => setScale(Math.max(0.7, scale - 0.1))} className="rounded-lg p-2 text-white/65 hover:bg-white/8"><Minus className="size-4" /></button>
          <span className="hidden min-w-10 text-center text-[9px] font-bold text-white/50 sm:block">{Math.round(scale * 100)}%</span>
          <button aria-label="Zoom in" onClick={() => setScale(Math.min(1.6, scale + 0.1))} className="rounded-lg p-2 text-white/65 hover:bg-white/8"><Plus className="size-4" /></button>
          <button aria-label="Rotate" className="hidden rounded-lg p-2 text-white/65 hover:bg-white/8 sm:block"><RotateCw className="size-4" /></button>
          <button aria-label="Full screen" className="hidden rounded-lg p-2 text-white/65 hover:bg-white/8 sm:block"><Expand className="size-4" /></button>
        </div>
      </div>
      <div className="max-h-[760px] min-h-[560px] overflow-auto bg-[#3b443f] p-4 sm:p-8">
        {url ? (
          <RealPdfDocument url={url} page={page} scale={scale} onLoad={setPages} />
        ) : (
          <DemoPdfPage page={page} scale={scale} title={title} />
        )}
      </div>
      <div className="flex items-center justify-between border-t border-white/8 bg-[#17201c] px-4 py-3">
        <p className="text-[9px] font-semibold text-white/35">Preview protected by signed access</p>
        {url ? <Button asChild size="sm" className="h-8"><a href={url} target="_blank" rel="noreferrer"><Download className="size-3.5" /> Download PDF</a></Button> : <Button size="sm" className="h-8"><Download className="size-3.5" /> Download PDF</Button>}
      </div>
    </div>
  );
}

function DemoPdfPage({ page, scale, title }: { page: number; scale: number; title: string }) {
  return (
    <div
      className="mx-auto min-h-[650px] origin-top bg-[#fffefa] p-7 text-[#17211d] shadow-[0_18px_60px_rgba(0,0,0,.3)] transition-transform sm:min-h-[720px] sm:p-12"
      style={{ width: "min(100%, 570px)", transform: `scale(${scale})`, marginBottom: `${(scale - 1) * 720}px` }}
    >
      <div className="flex items-start justify-between border-b-2 border-emerald-700 pb-5">
        <div>
          <p className="text-[8px] font-extrabold tracking-[.2em] text-emerald-700 uppercase">Islamic University of Technology</p>
          <h3 className="mt-2 font-serif text-xl font-bold sm:text-2xl">{title}</h3>
          <p className="mt-1 text-[9px] text-slate-500">ME 2201 · Fluid Mechanics · Lecture Series</p>
        </div>
        <div className="grid size-10 place-items-center rounded-full border-2 border-emerald-700 text-[9px] font-extrabold text-emerald-700">IUT</div>
      </div>
      <div className="mt-8">
        <h4 className="font-serif text-base font-bold">{page === 1 ? "1. Boundary Layer Fundamentals" : `${page}. Applied Flow Analysis`}</h4>
        <p className="mt-4 font-serif text-[11px] leading-6 text-slate-700">When a real fluid flows over a solid surface, viscous effects create a thin region in which velocity changes rapidly from zero at the wall to the free-stream value. This region is known as the boundary layer.</p>
        <div className="my-7 rounded-sm border border-slate-200 bg-slate-50 p-5">
          <div className="relative h-28 overflow-hidden border-b border-slate-500">
            {[0, 1, 2, 3, 4, 5].map((line) => <div key={line} className="absolute left-0 h-px bg-emerald-700/70" style={{ bottom: `${line * 14 + 8}px`, width: `${38 + line * 11}%`, transform: `rotate(${-6 + line * 1.2}deg)`, transformOrigin: "left" }} />)}
            <div className="absolute bottom-2 right-3 text-[8px] text-slate-500">u = U∞</div>
            <div className="absolute bottom-[-1px] left-4 text-[8px] text-slate-500">No-slip surface</div>
          </div>
          <p className="mt-3 text-center font-serif text-[8px] italic text-slate-500">Figure {page}.1: Velocity distribution inside a developing boundary layer</p>
        </div>
        <h4 className="font-serif text-sm font-bold">Key relationship</h4>
        <div className="my-4 text-center font-serif text-base italic">δ / x ≈ 5 / √Reₓ</div>
        <div className="grid grid-cols-2 gap-5">
          <p className="font-serif text-[9px] leading-5 text-slate-600">The thickness δ grows along the plate as momentum diffuses away from the surface. The Reynolds number based on distance x determines whether the layer remains laminar.</p>
          <p className="font-serif text-[9px] leading-5 text-slate-600">For practical calculations, transition is often assumed near Reₓ = 5 × 10⁵, although surface roughness and free-stream turbulence can shift this point.</p>
        </div>
        <div className="mt-8 rounded border-l-4 border-amber-500 bg-amber-50 p-4">
          <p className="text-[9px] font-bold text-amber-900">Exam note</p>
          <p className="mt-1 font-serif text-[9px] leading-5 text-amber-900/75">Always state the assumptions: steady, incompressible, two-dimensional flow with zero pressure gradient.</p>
        </div>
      </div>
      <div className="mt-10 flex justify-between border-t border-slate-200 pt-3 text-[7px] text-slate-400"><span>Syndicate House · Verified student resource</span><span>{page}</span></div>
    </div>
  );
}
