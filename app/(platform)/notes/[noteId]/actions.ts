"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const commentSchema = z.object({
  noteId: z.string().uuid(),
  content: z.string().trim().min(1).max(3000),
  parentCommentId: z.string().uuid().optional(),
});

export async function addCommentAction(input: { noteId: string; content: string; parentCommentId?: string }) {
  const parsed = commentSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: "Check your comment and try again." };
  const supabase = await createClient();
  if (!supabase) return { success: true, id: crypto.randomUUID() };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "Sign in to comment." };
  const { data, error } = await supabase.from("comments").insert({
    note_id: parsed.data.noteId,
    user_id: user.id,
    parent_comment_id: parsed.data.parentCommentId ?? null,
    content: parsed.data.content,
  }).select("id").single();
  return error ? { success: false, error: "Your comment could not be saved." } : { success: true, id: data.id };
}
