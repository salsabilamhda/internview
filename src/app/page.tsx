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

      {/* SECTION 2: 3 MANFAAT UTAMA — Tepat 1 Layar Penuh dengan Animasi Ambient Glow & Kartu Interaktif */}
      <section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] flex flex-col justify-center items-center py-10 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white border-t border-slate-100 overflow-hidden">
        {/* Subtle Tech Dot Pattern Texture di Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)] opacity-35 pointer-events-none" />

        {/* Ambient Glow Orbs Halus (Pendaran Lembut di Belakang Kartu) */}
        <div className="absolute top-1/4 -left-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-blue-100/70 blur-[110px] pointer-events-none animate-subtle-glow" />
        <div className="absolute bottom-1/4 -right-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-emerald-100/60 blur-[110px] pointer-events-none animate-subtle-glow [animation-delay:2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-50/60 blur-[130px] pointer-events-none" />

        <div className="w-full max-w-5xl mx-auto my-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-9">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
              Kenapa Harus Berbagi Ulasan?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] font-body">
              Kontribusi kecil Anda sangat berharga bagi rekan mahasiswa dan perkembangan jurusan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Kartu 1: Bantu Rekan Mahasiswa */}
            <div className="group relative bg-white/90 backdrop-blur-xs rounded-[22px] border border-slate-200/80 p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 overflow-hidden cursor-default animate-float-1">
              {/* Garis Aksen Gradien Atas */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 opacity-80 group-hover:h-1.5 transition-all duration-300" />
              
              {/* Watermark Icon Transparan di Sudut */}
              <GraduationCap className="absolute -bottom-3 -right-3 h-24 w-24 text-blue-500/[0.04] group-hover:text-blue-500/[0.09] group-hover:scale-110 transition-all duration-500 pointer-events-none" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-3 shadow-xs">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] group-hover:text-blue-700 transition-colors">
                Bantu Rekan Mahasiswa
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Memberikan gambaran jujur mengenai kultur kerja, bimbingan mentor, dan suasana kantor tempat magang.
              </p>
            </div>

            {/* Kartu 2: Evaluasi Mitra Industri */}
            <div className="group relative bg-white/90 backdrop-blur-xs rounded-[22px] border border-slate-200/80 p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-300 overflow-hidden cursor-default animate-float-2">
              {/* Garis Aksen Gradien Atas */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 opacity-80 group-hover:h-1.5 transition-all duration-300" />

              {/* Watermark Icon Transparan di Sudut */}
              <Building2 className="absolute -bottom-3 -right-3 h-24 w-24 text-emerald-500/[0.04] group-hover:text-emerald-500/[0.09] group-hover:scale-110 transition-all duration-500 pointer-events-none" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white group-hover:-rotate-3 shadow-xs">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] group-hover:text-emerald-700 transition-colors">
                Evaluasi Mitra Industri
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed font-body">
                Membantu pihak jurusan memetakan dan meningkatkan kualitas kerja sama dengan perusahaan mitra.
              </p>
            </div>

            {/* Kartu 3: Privasi Terlindungi */}
            <div className="group relative bg-white/90 backdrop-blur-xs rounded-[22px] border border-slate-200/80 p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-300 overflow-hidden cursor-default animate-float-3">
              {/* Garis Aksen Gradien Atas */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 opacity-80 group-hover:h-1.5 transition-all duration-300" />

              {/* Watermark Icon Transparan di Sudut */}
              <ShieldCheck className="absolute -bottom-3 -right-3 h-24 w-24 text-amber-500/[0.04] group-hover:text-amber-500/[0.09] group-hover:scale-110 transition-all duration-500 pointer-events-none" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white group-hover:rotate-3 shadow-xs">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] group-hover:text-amber-700 transition-colors">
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

          {/* CTA BANNER - STANDAR WCAG AAA (Kontras Tinggi & Ramah Aksesibilitas) */}
          <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#1E3A8A] border border-blue-700/60 p-8 sm:p-12 text-center shadow-xl shadow-blue-900/15">
            {/* Ambient subtle light glow in background */}
            <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-blue-400/20 blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-xl mx-auto">
              <h2
                style={{ color: "#ffffff" }}
                className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight leading-snug"
              >
                Punya Pengalaman Magang untuk Dibagikan?
              </h2>
              <p
                style={{ color: "#f8fafc" }}
                className="mt-3 text-sm sm:text-base font-body leading-relaxed max-w-lg mx-auto"
              >
                Hanya butuh beberapa menit untuk membantu rekan mahasiswa lainnya mendapatkan informasi terbaik.
              </p>

              <div className="mt-7 flex justify-center">
                <Link
                  href="/review"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm sm:text-base font-bold text-[#1E3A8A] hover:bg-slate-50 shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <span>Mulai Isi Ulasan</span>
                  <ArrowRight className="h-4 w-4 text-[#1E3A8A]" />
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
