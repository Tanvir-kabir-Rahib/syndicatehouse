"use server";

import { revalidatePath } from "next/cache";
import { noteFormSchema, MAX_NOTE_SIZE } from "@/lib/validations/note";
import { createClient } from "@/lib/supabase/server";

export type UploadResult = { success: boolean; error?: string; noteId?: string };

export async function uploadNoteAction(formData: FormData): Promise<UploadResult> {
  const tags = JSON.parse(String(formData.get("tags") || "[]")) as string[];
  const parsed = noteFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    department: formData.get("department"),
    batch: formData.get("batch"),
    semester: formData.get("semester"),
    course_id: formData.get("course_id"),
    teacher_name: formData.get("teacher_name"),
    note_type: formData.get("note_type"),
    visibility: formData.get("visibility"),
    tags,
  });
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };

  const file = formData.get("file");
  if (!(file instanceof File) || file.type !== "application/pdf") return { success: false, error: "Upload a valid PDF file." };
  if (file.size > MAX_NOTE_SIZE) return { success: false, error: "PDF files must be 25 MB or smaller." };

  const supabase = await createClient();
  if (!supabase) return { success: true, noteId: "demo-pending-note" };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Your session expired. Sign in and try again." };

  const noteId = crypto.randomUUID();
  const departmentCode = parsed.data.department.replace(/[^a-z0-9]/gi, "-").toLowerCase();
  const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filePath = `${departmentCode}/${parsed.data.batch}/${parsed.data.course_id}/${noteId}/${safeFileName}`;

  const { error: storageError } = await supabase.storage.from("notes").upload(filePath, file, {
    contentType: "application/pdf",
    upsert: false,
  });
  if (storageError) return { success: false, error: "The PDF could not be stored. Please try again." };

  const { error: insertError } = await supabase.from("notes").insert({
    id: noteId,
    title: parsed.data.title,
    description: parsed.data.description,
    course_id: parsed.data.course_id,
    uploader_id: user.id,
    department: parsed.data.department,
    batch: parsed.data.batch,
    semester: parsed.data.semester,
    teacher_name: parsed.data.teacher_name,
    note_type: parsed.data.note_type,
    file_name: safeFileName,
    file_path: filePath,
    file_size: file.size,
    mime_type: file.type,
    status: "pending",
    visibility: parsed.data.visibility,
    tags: parsed.data.tags,
  });

  if (insertError) {
    await supabase.storage.from("notes").remove([filePath]);
    return { success: false, error: "The note metadata could not be saved." };
  }

  if (parsed.data.tags.length) {
    await supabase.from("tags").upsert(
      parsed.data.tags.map((name) => ({ name })),
      { onConflict: "name", ignoreDuplicates: true },
    );
    const { data: storedTags } = await supabase.from("tags").select("id").in("name", parsed.data.tags);
    if (storedTags?.length) {
      await supabase.from("note_tags").insert(storedTags.map((tag) => ({ note_id: noteId, tag_id: tag.id })));
    }
  }

  revalidatePath("/library");
  return { success: true, noteId };
}
