import { UploadCloud } from "lucide-react";
import { UploadNoteForm } from "@/components/forms/upload-note-form";

export const metadata = { title: "Upload note" };

export default function UploadPage() {
  return (
    <div className="space-y-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-emerald-600"><UploadCloud className="size-4" /><span className="text-[10px] font-extrabold tracking-[0.16em] uppercase">Contribute to your community</span></div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Upload a note</h1>
        <p className="text-muted mt-2 max-w-2xl text-sm">Share a high-quality PDF with your batch. Every upload is securely stored and reviewed before publishing.</p>
      </div>
      <UploadNoteForm />
    </div>
  );
}
