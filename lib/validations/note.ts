import { z } from "zod";

export const noteFormSchema = z.object({
  title: z.string().trim().min(5, "Use a descriptive title.").max(140),
  description: z.string().trim().min(20, "Add at least 20 characters of context.").max(1500),
  department: z.string().min(1, "Select a department."),
  batch: z.string().trim().min(4, "Enter a batch."),
  semester: z.coerce.number().int().min(1).max(8),
  course_id: z.string().min(1, "Select a course."),
  teacher_name: z.string().trim().min(2, "Enter the teacher name.").max(100),
  note_type: z.enum(["lecture", "lab_report", "assignment", "previous_question", "book", "reference"]),
  visibility: z.enum(["batch", "department", "course"]),
  tags: z.array(z.string().min(1).max(32)).max(6),
});

export type NoteFormValues = z.infer<typeof noteFormSchema>;

export const MAX_NOTE_SIZE = 25 * 1024 * 1024;
