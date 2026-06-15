"use client";

import { FileCheck2, FileUp, X } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { cn, formatFileSize } from "@/lib/utils";

export function FileDropzone({ file, onChange }: { file?: File; onChange: (file?: File) => void }) {
  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    accept: { "application/pdf": [".pdf"] },
    maxSize: 25 * 1024 * 1024,
    maxFiles: 1,
    onDropAccepted: ([accepted]) => onChange(accepted),
  });

  if (file) {
    return (
      <div className="flex items-center gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/6 p-4">
        <span className="grid size-12 place-items-center rounded-xl bg-emerald-500 text-white"><FileCheck2 className="size-5" /></span>
        <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold">{file.name}</p><p className="text-muted mt-1 text-[10px]">{formatFileSize(file.size)} · PDF ready to upload</p></div>
        <button type="button" onClick={() => onChange(undefined)} className="text-muted rounded-xl p-2 hover:bg-red-500/10 hover:text-red-500"><X className="size-4" /></button>
      </div>
    );
  }

  return (
    <div>
      <div
        {...getRootProps()}
        className={cn(
          "cursor-pointer rounded-2xl border-2 border-dashed border-subtle bg-muted/40 px-5 py-10 text-center hover:border-emerald-500/35 hover:bg-emerald-500/5",
          isDragActive && "border-emerald-500 bg-emerald-500/8",
        )}
      >
        <input {...getInputProps()} />
        <span className="mx-auto grid size-13 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-600"><FileUp className="size-6" /></span>
        <p className="mt-4 text-sm font-bold">{isDragActive ? "Drop your PDF here" : "Drag and drop your PDF"}</p>
        <p className="text-muted mt-1 text-[10px]">or click to browse · PDF only · maximum 25 MB</p>
      </div>
      {fileRejections.length ? <p className="mt-2 text-[10px] font-semibold text-red-500">Choose one PDF smaller than 25 MB.</p> : null}
    </div>
  );
}
