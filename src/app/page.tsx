import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuroraHeroBackground from "@/components/AuroraHeroBackground";
import {
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  GraduationCap,
  Building2,
  HelpCircle,
  CheckCircle2,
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

      {/* SECTION 1: HERO — Tepat 1 Layar Penuh */}
      <section className="relative overflow-hidden min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-6 sm:py-10 px-4 sm:px-8 lg:px-12">
        {/* Organic Liquid Aurora & Subtle Wave Stream (NO TRIANGLE) */}
        <AuroraHeroBackground />

        {/* Ambient Top Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-gradient-to-r from-blue-300/25 via-sky-200/35 to-indigo-200/20 blur-3xl pointer-events-none rounded-full" />

        <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center justify-center my-auto">
          {/* Heading Utama (Gaya Editorial Minimalist dengan Serif Italic Gradient Highlight) */}
          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-slate-900 tracking-[-0.04em] leading-[1.08] sm:leading-[1.04]">
            Bagikan pengalaman <br />
            <span className="font-serif italic font-normal tracking-normal bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#0284C7] bg-clip-text text-transparent pr-1">
              magang industri
            </span>{" "}
            Anda.
          </h1>

          {/* Deskripsi Singkat */}
          <p className="mt-5 sm:mt-6 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-lg mx-auto">
            Bantu sesama mahasiswa mengetahui lingkungan kerja industri dan dukung evaluasi mitra magang JTI Polinema.
          </p>

          {/* Tombol CTA Pill Tunggal Elegan */}
          <div className="mt-7 sm:mt-9 flex justify-center">
            <Link
              href="/review"
              className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] hover:bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold px-8 sm:px-9 h-12 sm:h-13 shadow-md shadow-[#3B82F6]/25 hover:shadow-lg hover:shadow-[#3B82F6]/35 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Tulis ulasan sekarang</span>
            </Link>
          </div>

          {/* Subtle Bottom Note (Gaya Footer Note Referensi) */}
          <div className="mt-8 sm:mt-12 text-xs text-slate-400 font-normal tracking-wide">
            Hanya 3–5 Menit · Anonim & Aman · Tanpa Perlu Login
          </div>
        </div>
      </section>

      {/* SECTION 2: 3 MANFAAT UTAMA — Tepat 1 Layar Penuh */}
      <section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white border-t border-slate-100">
        <div className="w-full max-w-5xl mx-auto my-auto">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-9">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
              Kenapa Harus Berbagi Ulasan?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] font-body">
              Kontribusi kecil Anda sangat berharga bagi rekan mahasiswa dan perkembangan jurusan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="card-interactive p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 mb-4 transition-transform duration-300 group-hover:scale-110">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Bantu Rekan Mahasiswa
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Memberikan gambaran jujur mengenai kultur kerja, bimbingan mentor, dan suasana kantor tempat magang.
              </p>
            </div>

            <div className="card-interactive p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mb-4 transition-transform duration-300 group-hover:scale-110">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                Evaluasi Mitra Industri
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Membantu pihak jurusan memetakan dan meningkatkan kualitas kerja sama dengan perusahaan mitra.
              </p>
            </div>

            <div className="card-interactive p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 mb-4 transition-transform duration-300 group-hover:scale-110">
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

      {/* SECTION 3: INFORMASI PENGISIAN & CTA — Tepat 1 Layar Penuh */}
      <section id="panduan" className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-8 sm:py-12 px-4 sm:px-8 lg:px-12 bg-white">
        <div className="w-full max-w-5xl mx-auto my-auto space-y-6 sm:space-y-8">
          {/* FAQ Box */}
          <div className="w-full rounded-[20px] sm:rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 mb-4 text-[#0F172A]">
              <HelpCircle className="h-5 w-5 text-[#3B82F6]" />
              <h2 className="font-display font-bold text-base sm:text-lg">Informasi Pengisian</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-xs sm:text-sm text-[#475569] font-body">
              <div className="rounded-[16px] bg-white p-5 border border-[#E2E8F0] shadow-2xs hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <p className="font-display font-bold text-[#0F172A] text-sm sm:text-base">
                    Siapa yang dapat mengisi?
                  </p>
                </div>
                <p className="leading-relaxed pl-6">
                  Seluruh mahasiswa JTI Polinema yang sedang atau telah menyelesaikan program magang (MBKM maupun reguler).
                </p>
              </div>

              <div className="rounded-[16px] bg-white p-5 border border-[#E2E8F0] shadow-2xs hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 mb-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <p className="font-display font-bold text-[#0F172A] text-sm sm:text-base">
                    Magang lebih dari sekali?
                  </p>
                </div>
                <p className="leading-relaxed pl-6">
                  Anda dapat mengisi form kembali jika pernah magang di perusahaan atau periode magang yang berbeda.
                </p>
              </div>
            </div>
          </div>

          {/* CTA BANNER DENGAN GLOW */}
          <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-7 sm:p-11 text-center text-white shadow-xl shadow-blue-600/20">
            {/* Ambient subtle light glow in background */}
            <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-sky-400/20 blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto">
              <h2 className="text-xl sm:text-3xl font-display font-extrabold tracking-tight">
                Punya Pengalaman Magang untuk Dibagikan?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-blue-100 font-body">
                Hanya butuh beberapa menit untuk membantu rekan mahasiswa lainnya mendapatkan informasi terbaik.
              </p>

              <div className="mt-6 flex justify-center">
                <Link
                  href="/review"
                  className="inline-flex items-center gap-2 rounded-[14px] bg-white px-7 py-3.5 text-sm font-bold text-blue-700 hover:bg-blue-50 shadow-md transition-all hover:scale-105 active:scale-95"
                >
                  <span>Mulai Isi Ulasan</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
