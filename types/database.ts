export type UserRole = "super_admin" | "admin" | "moderator" | "member";
export type ProfileStatus = "active" | "banned" | "pending";
export type NoteStatus = "pending" | "approved" | "rejected";
export type NoteVisibility = "batch" | "department" | "course";
export type NoteType =
  | "lecture"
  | "lab_report"
  | "assignment"
  | "previous_question"
  | "book"
  | "reference";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string | null;
  department: string;
  batch: string;
  role: UserRole;
  status: ProfileStatus;
  created_at: string;
}

export interface Department {
  id: string;
  name: string;
  short_code: string;
  color?: string;
}

export interface Course {
  id: string;
  course_code: string;
  course_name: string;
  department_id: string;
  department: string;
  semester: number;
  note_count: number;
  activity: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  description: string;
  course_id: string;
  course_code: string;
  course_name: string;
  uploader_id: string;
  uploader_name: string;
  uploader_avatar?: string;
  department: string;
  batch: string;
  semester: number;
  teacher_name: string;
  note_type: NoteType;
  file_name: string;
  file_path: string;
  file_size: number;
  mime_type: string;
  status: NoteStatus;
  visibility: NoteVisibility;
  views: number;
  downloads: number;
  votes: number;
  comment_count: number;
  tags: string[];
  created_at: string;
  updated_at: string;
  accent: string;
  thumbnail?: string;
}

export interface Comment {
  id: string;
  note_id: string;
  user_id: string;
  user_name: string;
  user_role: UserRole;
  content: string;
  created_at: string;
  likes: number;
  replies?: Comment[];
}

export interface AllowedEmail {
  id: string;
  email: string;
  role: UserRole;
  department: string;
  batch: string;
  created_at: string;
  status: "active" | "invited";
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  created_at: string;
  tone: "green" | "blue" | "amber" | "red";
}

export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      notes: { Row: Note; Insert: Partial<Note>; Update: Partial<Note> };
      comments: { Row: Comment; Insert: Partial<Comment>; Update: Partial<Comment> };
      allowed_emails: { Row: AllowedEmail; Insert: Partial<AllowedEmail>; Update: Partial<AllowedEmail> };
    };
  };
}
