import { cookies } from "next/headers";
import crypto from "crypto";
import { createServerSupabaseClient } from "./supabase/server";

const SESSION_COOKIE_NAME = "internview_admin_session";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET ||
  "internview-jti-polinema-secret-salt-2026-bismillah-skripsi";

const DEFAULT_ADMIN_USERNAME =
  process.env.ADMIN_DEFAULT_USERNAME || "123456";
const DEFAULT_ADMIN_PASSWORD =
  process.env.ADMIN_DEFAULT_PASSWORD || "123456";

export interface AdminSession {
  isAuthenticated: boolean;
  username: string;
}

/**
 * Membuat token tanda tangan digital untuk cookie sesi
 */
function createSignature(payload: string): string {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
}

/**
 * Membuat sesi admin dan menyimpannya di HTTP-only cookie
 */
export async function createAdminSession(username: string): Promise<void> {
  const timestamp = Date.now();
  const payload = `${username}:${timestamp}`;
  const signature = createSignature(payload);
  const token = Buffer.from(`${payload}:${signature}`).toString("base64url");

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });
}

/**
 * Menghapus sesi admin (Logout)
 */
export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);

  // Jika Supabase terhubung, sign out juga dari Supabase
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  } catch (err) {
    console.error("Error signing out from Supabase:", err);
  }
}

/**
 * Memverifikasi apakah request saat ini memiliki sesi admin yang valid
 */
export async function verifyAdminSession(): Promise<AdminSession> {
  // 1. Cek Supabase Auth jika tersedia
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user && user.email) {
        return {
          isAuthenticated: true,
          username: user.email,
        };
      }
    }
  } catch (err) {
    // Supabase tidak aktif atau error, lanjut ke pengecekan cookie internal
  }

  // 2. Cek HTTP-only session cookie
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (!token) {
      return { isAuthenticated: false, username: "" };
    }

    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const parts = decoded.split(":");
    if (parts.length !== 3) {
      return { isAuthenticated: false, username: "" };
    }

    const [username, timestampStr, signature] = parts;
    const payload = `${username}:${timestampStr}`;
    const expectedSignature = createSignature(payload);

    if (signature !== expectedSignature) {
      return { isAuthenticated: false, username: "" };
    }

    const timestamp = parseInt(timestampStr, 10);
    const maxAgeMs = 7 * 24 * 60 * 60 * 1000; // 7 hari
    if (Date.now() - timestamp > maxAgeMs) {
      return { isAuthenticated: false, username: "" };
    }

    return {
      isAuthenticated: true,
      username,
    };
  } catch (err) {
    return { isAuthenticated: false, username: "" };
  }
}

export { DEFAULT_ADMIN_USERNAME, DEFAULT_ADMIN_PASSWORD };
