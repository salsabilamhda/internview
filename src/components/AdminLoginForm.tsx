"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { loginAdminAction } from "@/lib/actions/auth-actions";

export default function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await loginAdminAction({ username, password });
      if (res.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setErrorMessage(res.message || "Username atau kata sandi tidak sesuai.");
      }
    } catch (err) {
      setErrorMessage("Terjadi kesalahan pada sistem. Silakan coba kembali.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#F1F5F9] px-4 py-8 select-none font-body">
      {/* Card Login */}
      <div className="w-full max-w-md bg-white rounded-[24px] border border-[#E2E8F0] shadow-xl shadow-[#3B82F6]/5 p-6 sm:p-8">
        {/* Header Branding */}
        <div className="text-center mb-6">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25 mb-4">
            <GraduationCap className="h-8 w-8" />
          </div>

          <div className="flex items-center justify-center mb-2">
            <span className="font-display font-black text-[#0F172A] tracking-tight text-xl">
              Intern<span className="text-[#3B82F6]">View</span>
            </span>
          </div>

          <h1 className="text-lg sm:text-xl font-display font-extrabold text-[#0F172A] tracking-tight">
            Masuk ke Halaman Admin
          </h1>
        </div>

        {/* Alert Pesan Error */}
        {errorMessage && (
          <div className="mb-5 flex items-start gap-2.5 rounded-[12px] bg-[#FEF2F2] border border-[#FECACA] p-3 text-xs text-[#DC2626] animate-in fade-in duration-200">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#DC2626]" />
            <p className="font-medium leading-relaxed">{errorMessage}</p>
          </div>
        )}

        {/* Form Input */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username Input */}
          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs font-bold text-[#334155] mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4 w-4 text-[#94A3B8]" />
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username..."
                className="w-full h-10.5 pl-10 pr-3 text-xs rounded-[12px] border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-hidden focus:border-[#3B82F6] focus:ring-3 focus:ring-[#DBEAFE] transition-all"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-[#334155] mb-1.5"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#94A3B8]" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi..."
                className="w-full h-10.5 pl-10 pr-10 text-xs rounded-[12px] border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-hidden focus:border-[#3B82F6] focus:ring-3 focus:ring-[#DBEAFE] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-[#94A3B8] hover:text-[#0F172A] transition-colors cursor-pointer"
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Tombol Masuk */}
          <button
            type="submit"
            disabled={isLoading}
            className="skylearn-btn-primary w-full h-11 text-xs sm:text-sm font-bold shadow-md shadow-[#3B82F6]/20 mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Memverifikasi...</span>
              </>
            ) : (
              <>
                <span>Masuk ke Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        {/* Info Keamanan */}
        <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-[#64748B] bg-[#F1F5F9] px-3 py-1.5 rounded-full">
            <ShieldCheck className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Akses terproteksi & aman</span>
          </div>
        </div>
      </div>

      {/* Tombol Kembali ke Beranda (Posisi Center di Bawah) */}
      <div className="w-full max-w-md mt-6 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#1D4ED8] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
}
