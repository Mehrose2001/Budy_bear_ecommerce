import { ADMIN_TOKEN } from "@/data/admin";
import { getBearerToken, getRequestUser } from "@/lib/auth/session";
import { useHostingerBackend } from "@/lib/backendMode";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function isAdminRequest(request) {
  const token = getBearerToken(request);
  if (!token) return false;

  if (useHostingerBackend()) {
    const user = await getRequestUser(request);
    return String(user?.role || "").toLowerCase() === "admin";
  }

  if (isSupabaseConfigured()) {
    if (token === ADMIN_TOKEN) return false;
    const user = await getRequestUser(request);
    return String(user?.role || "").toLowerCase() === "admin";
  }

  if (process.env.NODE_ENV === "production") return false;
  return token === ADMIN_TOKEN;
}

export function getAccessToken(request) {
  return getBearerToken(request);
}
