import { z } from "zod";

export const allowedEmailSchema = z.object({
  email: z.string().trim().email().transform((value) => value.toLowerCase()),
  role: z.enum(["super_admin", "admin", "moderator", "member"]),
  department: z.string().trim().min(2).max(100),
  batch: z.string().trim().min(2).max(40),
});

export const bulkEmailsSchema = z.object({
  emails: z.string().transform((value) =>
    value.split(/[\n,;]+/).map((email) => email.trim().toLowerCase()).filter(Boolean),
  ).pipe(z.array(z.string().email()).min(1).max(200)),
  role: z.enum(["moderator", "member"]),
  department: z.string().trim().min(2).max(100),
  batch: z.string().trim().min(2).max(40),
});
