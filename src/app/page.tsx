import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  GraduationCap,
  Building2,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "InternView — Portal Ulasan Pengalaman Magang Mahasiswa | JTI Polinema",
  description:
    "Platform sederhana untuk berbagi ulasan dan evaluasi pengalaman magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang secara aman dan anonim.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      {/* HERO SECTION — Bersih, Rapi, & Langsung ke Tujuan */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#DBEAFE]/30 via-white to-white pt-16 pb-20 px-5 sm:px-8 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-xs mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
            <span>Portal Ulasan Magang Mahasiswa</span>
          </div>

          {/* Heading Utama */}
          <h1 className="text-3xl sm:text-5xl font-display font-black text-[#0F172A] tracking-tight leading-tight">
            Bagikan Pengalaman <br />
            <span className="text-[#3B82F6]">Magang Industri Anda</span>
          </h1>

          {/* Deskripsi Singkat (1 Kalimat Padat) */}
          <p className="mt-4 text-base sm:text-lg text-[#475569] font-body leading-relaxed max-w-xl mx-auto">
            Bantu sesama mahasiswa mengetahui lingkungan kerja industri dan dukung evaluasi mitra magang JTI Polinema.
          </p>

          {/* Tombol CTA Utama */}
          <div className="mt-8 flex justify-center">
            <Link
              href="/review"
              className="skylearn-btn-primary text-base font-bold px-8 h-14 shadow-md shadow-[#3B82F6]/20 group"
            >
              <span>Tulis Ulasan Sekarang</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 3 Keunggulan Singkat (Inline / Ringkas) */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-[#475569]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-1.5 font-medium">
              <Clock className="h-4 w-4 text-[#3B82F6]" />
              <span>Hanya 3–5 Menit</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              <span>100% Anonim & Aman</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-1.5 font-medium">
              <Award className="h-4 w-4 text-[#D97706]" />
              <span>Tanpa Perlu Login</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 MANFAAT UTAMA — Kartu Sederhana & To-The-Point */}
      <section className="py-16 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="skylearn-card p-6 bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DBEAFE] text-[#1D4ED8] mb-4">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A]">
                Bantu Rekan Mahasiswa
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Memberikan gambaran jujur mengenai kultur kerja, bimbingan mentor, dan suasana kantor tempat magang.
              </p>
            </div>

            <div className="skylearn-card p-6 bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DCFCE7] text-[#16A34A] mb-4">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A]">
                Evaluasi Mitra Industri
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Membantu pihak jurusan memetakan dan meningkatkan kualitas kerja sama dengan perusahaan mitra.
              </p>
            </div>

            <div className="skylearn-card p-6 bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FEF3C7] text-[#D97706] mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A]">
                Privasi Terlindungi
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                NIM Anda hanya digunakan untuk verifikasi sistem agar tidak duplikat dan tidak pernah dipublikasikan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ RINGKAS — Cukup 2 Poin Esensial */}
      <section className="pb-16 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-3xl rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4 text-[#0F172A]">
            <HelpCircle className="h-5 w-5 text-[#3B82F6]" />
            <h2 className="font-display font-bold text-lg">Informasi Pengisian</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-[#475569] font-body">
            <div className="rounded-[16px] bg-white p-4 border border-[#E2E8F0]">
              <p className="font-display font-bold text-[#0F172A] mb-1">Siapa yang dapat mengisi?</p>
              <p className="leading-relaxed">
                Seluruh mahasiswa JTI Polinema yang sedang atau telah menyelesaikan program magang (MBKM maupun reguler).
              </p>
            </div>

            <div className="rounded-[16px] bg-white p-4 border border-[#E2E8F0]">
              <p className="font-display font-bold text-[#0F172A] mb-1">Magang lebih dari sekali?</p>
              <p className="leading-relaxed">
                Anda dapat mengisi form kembali jika pernah magang di perusahaan atau periode semester yang berbeda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER MINIMALIS */}
      <section className="pb-20 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-3xl rounded-[24px] bg-[#1D4ED8] p-8 text-center text-white shadow-md shadow-[#1D4ED8]/15">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold">
            Punya Pengalaman Magang untuk Dibagikan?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#DBEAFE] max-w-md mx-auto">
            Hanya butuh beberapa menit untuk membantu rekan mahasiswa lainnya.
          </p>

          <div className="mt-6 flex justify-center">
            <Link
              href="/review"
              className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3 text-sm font-bold text-[#1D4ED8] hover:bg-[#F8FAFC] transition-all hover:scale-105 active:scale-95"
            >
              <span>Mulai Isi Ulasan</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
