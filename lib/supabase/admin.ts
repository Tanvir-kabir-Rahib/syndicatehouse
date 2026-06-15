import { createClient } from "@supabase/supabase-js";

export function getAdminKeyStatus() {
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  const isSecretKey = key.startsWith("sb_secret_") && key.length > 30;
  const isLegacyServiceRoleKey = key.startsWith("eyJ") && key.length > 100;

  return {
    key,
    isValid: isSecretKey || isLegacyServiceRoleKey,
  };
}

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const { key, isValid } = getAdminKeyStatus();
  if (!url || !isValid) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
