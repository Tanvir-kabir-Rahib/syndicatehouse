import { unstable_noStore as noStore } from "next/cache";
import { comments as demoComments, notes as demoNotes } from "@/lib/demo-data";
import { createClient } from "@/lib/supabase/server";
import type { Comment, Note } from "@/types/database";

type NoteRow = Record<string, unknown> & {
  id: string;
  title: string;
  description: string;
  course_id: string;
  uploader_id: string;
  department: string;
  batch: string;
  semester: number;
  teacher_name: string | null;
  note_type: Note["note_type"];
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  status: Note["status"];
  visibility: Note["visibility"];
  views: number;
  downloads: number;
  created_at: string;
  updated_at: string;
  courses?: { course_code?: string; course_name?: string } | null;
  profiles?: { full_name?: string; avatar_url?: string | null } | null;
  note_tags?: Array<{ tags?: { name?: string } | null }>;
  note_votes?: Array<{ count?: number }>;
  comments?: Array<{ count?: number }>;
};

const noteSelect = `
  *,
  courses(course_code, course_name),
  profiles!notes_uploader_id_fkey(full_name, avatar_url),
  note_tags(tags(name)),
  note_votes(count),
  comments(count)
`;

function accentForType(type: Note["note_type"]) {
  if (type === "lecture") return "emerald";
  if (type === "reference" || type === "book") return "orange";
  if (type === "previous_question") return "amber";
  if (type === "assignment" || type === "lab_report") return "blue";
  return "violet";
}

export function mapNoteRow(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    course_id: row.course_id,
    course_code: row.courses?.course_code ?? "COURSE",
    course_name: row.courses?.course_name ?? "Course resource",
    uploader_id: row.uploader_id,
    uploader_name: row.profiles?.full_name ?? "IUT Student",
    uploader_avatar: row.profiles?.avatar_url ?? undefined,
    department: row.department,
    batch: row.batch,
    semester: row.semester,
    teacher_name: row.teacher_name ?? "Course instructor",
    note_type: row.note_type,
    file_name: row.file_name,
    file_path: row.file_path,
    file_size: Number(row.file_size),
    mime_type: row.mime_type,
    status: row.status,
    visibility: row.visibility,
    views: row.views,
    downloads: row.downloads,
    votes: row.note_votes?.[0]?.count ?? 0,
    comment_count: row.comments?.[0]?.count ?? 0,
    tags: row.note_tags?.flatMap((item) => item.tags?.name ? [item.tags.name] : []) ?? [],
    created_at: row.created_at,
    updated_at: row.updated_at,
    accent: accentForType(row.note_type),
  };
}

export async function listApprovedNotes() {
  noStore();
  const supabase = await createClient();
  if (!supabase) return demoNotes.filter((note) => note.status === "approved");
  const { data, error } = await supabase.from("notes").select(noteSelect).eq("status", "approved").order("created_at", { ascending: false });
  if (error) {
    console.error("Could not load notes:", error.message);
    return [];
  }
  return (data as unknown as NoteRow[]).map(mapNoteRow);
}

export async function getNoteById(noteId: string) {
  noStore();
  const supabase = await createClient();
  if (!supabase) return demoNotes.find((note) => note.id === noteId) ?? null;
  const { data, error } = await supabase.from("notes").select(noteSelect).eq("id", noteId).maybeSingle();
  if (error || !data) return null;
  return mapNoteRow(data as unknown as NoteRow);
}

export async function listPendingNotes() {
  noStore();
  const supabase = await createClient();
  if (!supabase) return demoNotes.filter((note) => note.status === "pending");
  const { data, error } = await supabase.from("notes").select(noteSelect).eq("status", "pending").order("created_at", { ascending: true });
  if (error) return [];
  return (data as unknown as NoteRow[]).map(mapNoteRow);
}

export async function getNoteComments(noteId: string) {
  noStore();
  const supabase = await createClient();
  if (!supabase) return demoComments.filter((comment) => comment.note_id === noteId);
  const { data, error } = await supabase
    .from("comments")
    .select("id,note_id,user_id,parent_comment_id,content,created_at,profiles!comments_user_id_fkey(full_name,role)")
    .eq("note_id", noteId)
    .eq("is_deleted", false)
    .eq("is_hidden", false)
    .order("created_at", { ascending: false });
  if (error || !data) return [];

  const mapped = (data as unknown as Array<Record<string, unknown> & {
    id: string; note_id: string; user_id: string; parent_comment_id?: string | null; content: string; created_at: string;
    profiles?: { full_name?: string; role?: Comment["user_role"] } | null;
  }>).map((row): Comment & { parent_comment_id?: string | null } => ({
    id: row.id,
    note_id: row.note_id,
    user_id: row.user_id,
    user_name: row.profiles?.full_name ?? "IUT Student",
    user_role: row.profiles?.role ?? "member",
    content: row.content,
    created_at: row.created_at,
    likes: 0,
    parent_comment_id: row.parent_comment_id,
  }));

  const children = new Map<string, Comment[]>();
  mapped.forEach((comment) => {
    if (comment.parent_comment_id) children.set(comment.parent_comment_id, [...(children.get(comment.parent_comment_id) ?? []), comment]);
  });
  return mapped.filter((comment) => !comment.parent_comment_id).map((comment) => ({ ...comment, replies: children.get(comment.id) }));
}

export async function getSignedNoteUrl(filePath: string) {
  const supabase = await createClient();
  if (!supabase) return null;
  const { data, error } = await supabase.storage.from("notes").createSignedUrl(filePath, 600);
  return error ? null : data.signedUrl;
}
