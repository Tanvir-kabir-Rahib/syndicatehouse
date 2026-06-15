import type { Note, Profile, UserRole } from "@/types/database";

const roleRank: Record<UserRole, number> = {
  member: 0,
  moderator: 1,
  admin: 2,
  super_admin: 3,
};

export function hasRole(profile: Pick<Profile, "role">, required: UserRole) {
  return roleRank[profile.role] >= roleRank[required];
}

export function canModerate(profile: Pick<Profile, "role">) {
  return hasRole(profile, "moderator");
}

export function canManageUsers(profile: Pick<Profile, "role">) {
  return hasRole(profile, "admin");
}

export function canViewNote(profile: Profile, note: Note) {
  if (profile.status !== "active") return false;
  if (canModerate(profile) || note.uploader_id === profile.id) return true;
  if (note.status !== "approved") return false;
  if (note.visibility === "batch") return profile.batch === note.batch;
  if (note.visibility === "department") return profile.department === note.department;
  return true;
}

export function canDeleteNote(profile: Profile, note: Note) {
  if (canModerate(profile)) return true;
  return note.uploader_id === profile.id && note.status === "pending";
}
