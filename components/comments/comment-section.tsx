"use client";

import { MessageCircle, Send, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { comments as initialComments, demoProfile } from "@/lib/demo-data";
import type { Comment } from "@/types/database";
import { addCommentAction } from "@/app/(platform)/notes/[noteId]/actions";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { formatRelativeDate } from "@/lib/utils";
import { toast } from "sonner";

export function CommentSection({ noteId, initialData }: { noteId: string; initialData?: Comment[] }) {
  const [comments, setComments] = useState(initialData ?? initialComments.filter((comment) => comment.note_id === noteId));
  const [content, setContent] = useState("");

  async function addComment() {
    if (content.trim().length < 2) return;
    const result = /^[0-9a-f-]{36}$/i.test(noteId)
      ? await addCommentAction({ noteId, content: content.trim() })
      : { success: true, id: crypto.randomUUID() };
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    const comment: Comment = {
      id: result.id ?? crypto.randomUUID(),
      note_id: noteId,
      user_id: demoProfile.id,
      user_name: demoProfile.full_name,
      user_role: demoProfile.role,
      content: content.trim(),
      created_at: new Date().toISOString(),
      likes: 0,
    };
    setComments([comment, ...comments]);
    setContent("");
    toast.success("Comment added");
  }

  return (
    <section className="surface rounded-3xl p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><MessageCircle className="size-5" /></span>
        <div>
          <h2 className="font-display text-lg font-extrabold">Discussion</h2>
          <p className="text-muted text-[10px]">{comments.length} comments · Keep it useful and kind</p>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <UserAvatar name={demoProfile.full_name} size="sm" />
        <div className="flex-1">
          <Textarea value={content} onChange={(event) => setContent(event.target.value)} className="min-h-22" placeholder="Ask a question or add useful context..." />
          <div className="mt-2 flex justify-end"><Button size="sm" onClick={addComment} disabled={!content.trim()}><Send className="size-3.5" /> Comment</Button></div>
        </div>
      </div>

      <div className="mt-6 space-y-5 border-t border-subtle pt-6">
        {comments.map((comment) => <CommentItem key={comment.id} comment={comment} />)}
      </div>
    </section>
  );
}

export function CommentItem({ comment, nested = false }: { comment: Comment; nested?: boolean }) {
  const [liked, setLiked] = useState(false);
  return (
    <div className={nested ? "ml-8 border-l border-subtle pl-4 sm:ml-11" : ""}>
      <div className="flex gap-3">
        <UserAvatar name={comment.user_name} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold">{comment.user_name}</span>
            {comment.user_role === "moderator" ? <Badge tone="green">Moderator</Badge> : null}
            <span className="text-muted text-[9px]">{formatRelativeDate(comment.created_at)}</span>
          </div>
          <p className="text-muted mt-2 text-xs leading-5">{comment.content}</p>
          <div className="mt-2 flex items-center gap-3">
            <button onClick={() => setLiked(!liked)} className={`flex items-center gap-1 text-[10px] font-bold ${liked ? "text-emerald-600" : "text-muted hover:text-[var(--foreground)]"}`}><ThumbsUp className="size-3.5" fill={liked ? "currentColor" : "none"} /> {comment.likes + (liked ? 1 : 0)}</button>
            <button className="text-muted text-[10px] font-bold hover:text-[var(--foreground)]">Reply</button>
          </div>
        </div>
      </div>
      {comment.replies?.map((reply) => <div className="mt-4" key={reply.id}><CommentItem comment={reply} nested /></div>)}
    </div>
  );
}
