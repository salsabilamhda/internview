"use server";

import { ActionResult } from "@/types/database";
import {
  createAdminSession,
  destroyAdminSession,
  DEFAULT_ADMIN_USERNAME,
  DEFAULT_ADMIN_PASSWORD,
} from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface LoginParams {
  username: string;
  password: string;
}

export async function loginAdminAction(
  params: LoginParams
): Promise<ActionResult<{ redirectUrl: string }>> {
  try {
    const username = params.username.trim();
    const password = params.password;

    if (!username || !password) {
      return {
        success: false,
        message: "Username dan kata sandi wajib diisi.",
      };
    }

    // 1. Coba verifikasi dengan Supabase Auth jika format email dan terkonfigurasi
    if (username.includes("@")) {
      try {
        const supabase = await createServerSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: username.toLowerCase(),
            password,
          });

          if (!error && data.user) {
            await createAdminSession(username);
            return {
              success: true,
              message: "Login berhasil.",
              data: { redirectUrl: "/admin" },
            };
          }
        }
      } catch (sbErr) {
        // Abaikan error Supabase, lanjut ke validasi kredensial username
      }
    }

    // 2. Cocokkan dengan username dan password default (123456 / 123456)
    const isUsernameValid = username === DEFAULT_ADMIN_USERNAME;
    const isPasswordValid = password === DEFAULT_ADMIN_PASSWORD;

    if (isUsernameValid && isPasswordValid) {
      await createAdminSession(username);
      return {
        success: true,
        message: "Login berhasil sebagai Administrator.",
        data: { redirectUrl: "/admin" },
      };
    }

    return {
      success: false,
      message: "Username atau kata sandi tidak sesuai.",
    };
  } catch (error) {
    console.error("Error pada loginAdminAction:", error);
    return {
      success: false,
      message: "Terjadi kendala saat memproses login. Silakan coba lagi.",
    };
  }
}

export async function logoutAdminAction(): Promise<ActionResult> {
  try {
    await destroyAdminSession();
    return {
      success: true,
      message: "Berhasil logout.",
    };
  } catch (error) {
    console.error("Error pada logoutAdminAction:", error);
    return {
      success: false,
      message: "Gagal memproses logout.",
    };
  }
}
