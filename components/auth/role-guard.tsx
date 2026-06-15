import type { Profile, UserRole } from "@/types/database";
import { hasRole } from "@/lib/auth/permissions";

export function RoleGuard({
  profile,
  role,
  children,
  fallback = null,
}: {
  profile: Pick<Profile, "role">;
  role: UserRole;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  return hasRole(profile, role) ? children : fallback;
}

export function AdminGuard({
  profile,
  children,
  fallback = null,
}: {
  profile: Pick<Profile, "role">;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  return <RoleGuard profile={profile} role="admin" fallback={fallback}>{children}</RoleGuard>;
}
