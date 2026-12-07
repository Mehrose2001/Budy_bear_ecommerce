import { useHostingerBackend } from "@/lib/backendMode";

export function getBearerToken(request) {
  const header = request?.headers?.get?.("authorization") || "";
  if (header.toLowerCase().startsWith("bearer ")) {
    return header.slice(7).trim();
  }
  return "";
}

export async function getRequestUser(request) {
  const token = getBearerToken(request);
  if (!token) return null;

  if (useHostingerBackend()) {
    const { getUserFromAccessToken } = await import("@/services/hostinger/auth");
    return getUserFromAccessToken(token);
  }

  const { getSupabaseRequestUser } = await import("@/lib/supabase/server");
  return getSupabaseRequestUser(request);
}
