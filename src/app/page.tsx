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

      {/* SECTION 1: HERO — Memenuhi 1 Layar Penuh */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#DBEAFE]/30 via-white to-white min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-6 sm:py-10 px-4 sm:px-8 lg:px-12">
        <div className="w-full max-w-4xl text-center flex flex-col items-center justify-center my-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-2xs mb-5 sm:mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
            <span>Portal Ulasan Magang Mahasiswa</span>
          </div>

          {/* Heading Utama */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black text-[#0F172A] tracking-tight leading-tight">
            Bagikan Pengalaman <br />
            <span className="text-[#3B82F6]">Magang Industri Anda</span>
          </h1>

          {/* Deskripsi Singkat */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#475569] font-body leading-relaxed max-w-2xl mx-auto">
            Bantu sesama mahasiswa mengetahui lingkungan kerja industri dan dukung evaluasi mitra magang JTI Polinema.
          </p>

          {/* Tombol CTA Utama */}
          <div className="mt-6 sm:mt-8 flex justify-center">
            <Link
              href="/review"
              className="skylearn-btn-primary text-sm sm:text-base font-bold px-8 h-13 sm:h-14 shadow-md shadow-[#3B82F6]/20 group"
            >
              <span>Tulis Ulasan Sekarang</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* 3 Keunggulan Singkat */}
          <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-6 text-xs text-[#475569]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 sm:px-4 py-1.5 font-medium">
              <Clock className="h-4 w-4 text-[#3B82F6]" />
              <span>Hanya 3–5 Menit</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 sm:px-4 py-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              <span>Anonim & Aman</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 sm:px-4 py-1.5 font-medium">
              <Award className="h-4 w-4 text-[#D97706]" />
              <span>Tanpa Perlu Login</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3 MANFAAT UTAMA — Memenuhi 1 Layar Penuh */}
      <section className="min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-8 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="w-full my-auto max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <h2 className="font-display font-black text-xl sm:text-3xl text-[#0F172A] tracking-tight">
              Kenapa Harus Berbagi Ulasan?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] font-body">
              Kontribusi kecil Anda sangat berharga bagi rekan mahasiswa dan perkembangan jurusan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="skylearn-card p-5 sm:p-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] sm:rounded-[20px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DBEAFE] text-[#1D4ED8] mb-3 sm:mb-4">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Bantu Rekan Mahasiswa
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Memberikan gambaran jujur mengenai kultur kerja, bimbingan mentor, dan suasana kantor tempat magang.
              </p>
            </div>

            <div className="skylearn-card p-5 sm:p-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] sm:rounded-[20px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#DCFCE7] text-[#16A34A] mb-3 sm:mb-4">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Evaluasi Mitra Industri
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Membantu pihak jurusan memetakan dan meningkatkan kualitas kerja sama dengan perusahaan mitra.
              </p>
            </div>

            <div className="skylearn-card p-5 sm:p-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[18px] sm:rounded-[20px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FEF3C7] text-[#D97706] mb-3 sm:mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Privasi Terlindungi
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                NIM Anda hanya digunakan untuk verifikasi sistem agar tidak duplikat dan tidak pernah dipublikasikan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INFORMASI & CTA — Memenuhi 1 Layar Penuh */}
      <section className="min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-8 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="w-full my-auto max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {/* FAQ Box */}
          <div className="w-full rounded-[20px] sm:rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8">
            <div className="flex items-center gap-2 mb-4 text-[#0F172A]">
              <HelpCircle className="h-5 w-5 text-[#3B82F6]" />
              <h2 className="font-display font-bold text-base sm:text-lg">Informasi Pengisian</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-xs sm:text-sm text-[#475569] font-body">
              <div className="rounded-[16px] bg-white p-4 sm:p-5 border border-[#E2E8F0]">
                <p className="font-display font-bold text-[#0F172A] mb-1.5 text-sm sm:text-base">Siapa yang dapat mengisi?</p>
                <p className="leading-relaxed">
                  Seluruh mahasiswa JTI Polinema yang sedang atau telah menyelesaikan program magang (MBKM maupun reguler).
                </p>
              </div>

              <div className="rounded-[16px] bg-white p-4 sm:p-5 border border-[#E2E8F0]">
                <p className="font-display font-bold text-[#0F172A] mb-1.5 text-sm sm:text-base">Magang lebih dari sekali?</p>
                <p className="leading-relaxed">
                  Anda dapat mengisi form kembali jika pernah magang di perusahaan atau periode semester yang berbeda.
                </p>
              </div>
            </div>
          </div>

          {/* CTA BANNER */}
          <div className="w-full rounded-[20px] sm:rounded-[24px] bg-[#1D4ED8] p-6 sm:p-10 text-center text-white shadow-md shadow-[#1D4ED8]/15">
            <h2 className="text-xl sm:text-3xl font-display font-extrabold">
              Punya Pengalaman Magang untuk Dibagikan?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#DBEAFE] max-w-md mx-auto">
              Hanya butuh beberapa menit untuk membantu rekan mahasiswa lainnya.
            </p>

            <div className="mt-6 flex justify-center">
              <Link
                href="/review"
                className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3.5 text-sm font-bold text-[#1D4ED8] hover:bg-[#F8FAFC] transition-all hover:scale-105 active:scale-95"
              >
                <span>Mulai Isi Ulasan</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
