import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createServerSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl) {
    return null;
  }

  // Prioritaskan service_role key untuk operasi server-side (bypass RLS)
  const apiKey =
    serviceRoleKey && serviceRoleKey !== supabaseAnonKey
      ? serviceRoleKey
      : supabaseAnonKey;

  if (!apiKey) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, apiKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Dipanggil dari Server Component, abaikan error setAll
        }
      },
    },
  });
}
