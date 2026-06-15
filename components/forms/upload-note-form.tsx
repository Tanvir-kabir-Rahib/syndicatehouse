"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { CheckCircle2, FileText, Info, LoaderCircle, ShieldCheck, UploadCloud } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { courses } from "@/lib/demo-data";
import { noteFormSchema, type NoteFormValues } from "@/lib/validations/note";
import { uploadNoteAction } from "@/app/(platform)/upload/actions";
import { FileDropzone } from "@/components/forms/file-dropzone";
import { TagInput } from "@/components/forms/tag-input";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const fieldClass = "h-12 w-full rounded-xl border border-subtle bg-[var(--card-solid)] px-4 text-sm shadow-sm outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10";

export function UploadNoteForm() {
  const [file, setFile] = useState<File>();
  const [complete, setComplete] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NoteFormValues>({
    resolver: zodResolver(noteFormSchema),
    defaultValues: {
      department: "Mechanical Engineering",
      batch: "ME-2024",
      semester: 3,
      course_id: "fluid-mechanics",
      note_type: "lecture",
      visibility: "batch",
      tags: [],
    },
  });

  const submit = async (values: NoteFormValues) => {
    if (!file) {
      toast.error("Choose a PDF before submitting.");
      return;
    }
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (key !== "tags") formData.set(key, String(value));
    });
    formData.set("tags", JSON.stringify(values.tags));
    formData.set("file", file);
    const result = await uploadNoteAction(formData);
    if (!result.success) {
      toast.error(result.error ?? "Upload failed.");
      return;
    }
    setComplete(true);
    toast.success("Your note is waiting for approval.");
  };

  if (complete) {
    return (
      <div className="surface flex min-h-[520px] flex-col items-center justify-center rounded-3xl p-8 text-center">
        <span className="grid size-20 place-items-center rounded-3xl bg-emerald-500/10 text-emerald-600"><CheckCircle2 className="size-9" /></span>
        <h2 className="font-display mt-6 text-2xl font-extrabold">Upload received</h2>
        <p className="text-muted mt-3 max-w-md text-sm leading-6">Your note has been uploaded and is waiting for approval. You’ll see it in the library as soon as a moderator reviews it.</p>
        <div className="mt-7 flex gap-3">
          <Button onClick={() => { setComplete(false); setFile(undefined); reset(); }}>Upload another</Button>
          <Button variant="outline" onClick={() => window.location.assign("/library")}>Return to library</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="grid gap-6 xl:grid-cols-[1fr_330px]">
      <div className="surface space-y-7 rounded-3xl p-5 sm:p-7">
        <div className="flex items-center gap-3 border-b border-subtle pb-5">
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><FileText className="size-5" /></span>
          <div><h2 className="font-display text-lg font-extrabold">Resource details</h2><p className="text-muted text-[10px]">Clear metadata makes your note easier to discover.</p></div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Title" error={errors.title?.message} className="sm:col-span-2">
            <Input {...register("title")} placeholder="e.g. Boundary Layer Theory — Complete Notes" />
          </Field>
          <Field label="Description" error={errors.description?.message} className="sm:col-span-2">
            <Textarea {...register("description")} placeholder="What does this note cover? Mention chapters, topics, or exam relevance." />
          </Field>
          <Field label="Department" error={errors.department?.message}>
            <select {...register("department")} className={fieldClass}>
              <option>Mechanical Engineering</option><option>Electrical & Electronic</option><option>Computer Science</option><option>Civil Engineering</option><option>Common Core</option>
            </select>
          </Field>
          <Field label="Batch" error={errors.batch?.message}><Input {...register("batch")} placeholder="ME-2024" /></Field>
          <Field label="Semester" error={errors.semester?.message}>
            <select {...register("semester")} className={fieldClass}>{[1,2,3,4,5,6,7,8].map((semester) => <option value={semester} key={semester}>Semester {semester}</option>)}</select>
          </Field>
          <Field label="Course" error={errors.course_id?.message}>
            <select {...register("course_id")} className={fieldClass}>{courses.map((course) => <option value={course.id} key={course.id}>{course.course_code} — {course.course_name}</option>)}</select>
          </Field>
          <Field label="Teacher name" error={errors.teacher_name?.message}><Input {...register("teacher_name")} placeholder="Course teacher" /></Field>
          <Field label="Note type" error={errors.note_type?.message}>
            <select {...register("note_type")} className={fieldClass}><option value="lecture">Lecture note</option><option value="lab_report">Lab report</option><option value="assignment">Assignment</option><option value="previous_question">Previous question</option><option value="book">Book</option><option value="reference">Reference</option></select>
          </Field>
          <Field label="Who can view it?" error={errors.visibility?.message} className="sm:col-span-2">
            <div className="grid gap-2 sm:grid-cols-3">
              {[["batch", "My batch", "Only ME-2024"], ["department", "Department", "All ME students"], ["course", "Course", "Course members"]].map(([value, label, detail]) => (
                <label key={value} className="cursor-pointer rounded-xl border border-subtle bg-[var(--card-solid)] p-3 has-[:checked]:border-emerald-500/45 has-[:checked]:bg-emerald-500/6">
                  <input {...register("visibility")} value={value} type="radio" className="sr-only" />
                  <span className="block text-xs font-bold">{label}</span><span className="text-muted mt-1 block text-[9px]">{detail}</span>
                </label>
              ))}
            </div>
          </Field>
          <Field label="Tags" error={errors.tags?.message} className="sm:col-span-2">
            <Controller control={control} name="tags" render={({ field }) => <TagInput value={field.value} onChange={field.onChange} />} />
          </Field>
        </div>

        <div className="border-t border-subtle pt-6">
          <p className="mb-3 text-xs font-bold">PDF file</p>
          <FileDropzone file={file} onChange={setFile} />
        </div>
      </div>

      <aside className="space-y-4 xl:sticky xl:top-24 xl:h-fit">
        <div className="surface rounded-3xl p-5">
          <div className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="size-5 text-emerald-600" /> Before you upload</div>
          <ul className="text-muted mt-4 space-y-3 text-[11px] leading-5">
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" /> Make sure the material is accurate and readable.</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" /> Remove phone numbers or personal information.</li>
            <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" /> Upload only content you have permission to share.</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-blue-500/15 bg-blue-500/7 p-5">
          <div className="flex gap-3"><Info className="size-5 shrink-0 text-blue-500" /><div><p className="text-xs font-bold text-blue-700 dark:text-blue-300">Moderator review</p><p className="text-muted mt-1 text-[10px] leading-5">New uploads remain private and pending until approved by a moderator or admin.</p></div></div>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <UploadCloud className="size-4" />}
          {isSubmitting ? "Uploading securely..." : "Submit for approval"}
        </Button>
      </aside>
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return <label className={`block ${className}`}><span className="mb-2 block text-xs font-bold">{label}</span>{children}{error ? <span className="mt-1.5 block text-[10px] font-semibold text-red-500">{error}</span> : null}</label>;
}
