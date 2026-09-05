import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewForm from "@/components/ReviewForm";
import { getIndustries, PERIOD_OPTIONS, DIVISION_OPTIONS } from "@/lib/data-service";
import {
  Clock,
  ShieldCheck,
  Award,
  ChevronDown,
  Building,
  GraduationCap,
  Sparkles,
  HeartHandshake,
} from "lucide-react";

export const metadata = {
  title: "Portal Ulasan Pengalaman Magang Mahasiswa | JTI Polinema",
  description:
    "Bagikan pengalaman magang Anda untuk mendukung penelitian analisis sentimen dan evaluasi industri mitra Jurusan Teknologi Informasi Politeknik Negeri Malang.",
};

export default async function HomePage() {
  const industries = await getIndustries();

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      {/* HERO SECTION — Skylearn Warmly Bright Aesthetic */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#DBEAFE]/40 via-white to-white pt-12 pb-16 px-5 sm:px-8 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-3xl text-center">
          {/* Achievement Pill / Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-xs mb-6">
            <Sparkles className="h-4 w-4 text-[#FBBF24]" />
            <span>Riset Skripsi Analisis Sentimen JTI Polinema 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Ceritakan Pengalaman <br />
            <span className="text-[#3B82F6]">Magang Industri Anda</span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#475569] font-body leading-relaxed max-w-2xl mx-auto">
            Setiap cerita dan pengalaman nyata Anda sangat berharga untuk membantu kampus mengevaluasi mitra magang serta menjadi korpus dataset penelitian analisis sentimen.
          </p>

          {/* Quick Value Cards (Skylearn 20px Radius Cards with Soft Shadows) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto text-left">
            <div className="skylearn-card p-4 flex items-center gap-3.5 bg-[#F8FAFC]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#DBEAFE] text-[#1D4ED8]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-display font-bold text-[#0F172A]">3–5 Menit</p>
                <p className="text-xs text-[#475569]">Pengisian Cepat</p>
              </div>
            </div>

            <div className="skylearn-card p-4 flex items-center gap-3.5 bg-[#F8FAFC]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#DCFCE7] text-[#16A34A]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-display font-bold text-[#0F172A]">100% Anonim</p>
                <p className="text-xs text-[#475569]">NIM Terproteksi</p>
              </div>
            </div>

            <div className="skylearn-card p-4 flex items-center gap-3.5 bg-[#F8FAFC]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#FEF3C7] text-[#D97706]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-display font-bold text-[#0F172A]">Tanpa Akun</p>
                <p className="text-xs text-[#475569]">Langsung Mengisi</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href="#form-ulasan"
              className="skylearn-btn-primary text-base font-bold shadow-md shadow-[#3B82F6]/20"
            >
              <span>Mulai Tulis Pengalamanmu</span>
              <ChevronDown className="h-5 w-5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* FORM SECTION (Container max-w-2xl with 48px vertical rhythm) */}
      <main id="form-ulasan" className="flex-1 py-14 px-5 sm:px-8 bg-[#F8FAFC]/50">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-8">
            <span className="skylearn-pill bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold border border-[#BFDBFE] mb-2">
              Form Pengalaman Mahasiswa
            </span>
            <h2 className="text-2xl font-display font-extrabold text-[#0F172A]">
              Isi Sebentar, Ceritakan, Selesai!
            </h2>
            <p className="text-sm text-[#475569] mt-1 font-body">
              Pilih tempat magangmu dan berikan gambaran jujur tentang pengalaman yang kamu lalui.
            </p>
          </div>

          <ReviewForm
            industries={industries}
            periods={PERIOD_OPTIONS}
            divisions={DIVISION_OPTIONS}
          />
        </div>
      </main>

      {/* FAQ & PETUNJUK PENGISIAN (Skylearn Cards) */}
      <section className="bg-white border-t border-[#E2E8F0] py-16 px-5 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <span className="skylearn-pill bg-[#FEF3C7] text-[#D97706] text-xs font-bold border border-[#FDE68A] mb-2">
              Bantuan & FAQ
            </span>
            <h2 className="text-2xl font-display font-extrabold text-[#0F172A]">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-[#475569] font-body">
            <div className="skylearn-card p-6 bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-[#0F172A] flex items-center gap-2.5 text-base">
                <GraduationCap className="h-5 w-5 text-[#3B82F6]" />
                Siapa saja yang dapat mengisi?
              </h3>
              <p className="mt-2.5 leading-relaxed text-sm">
                Seluruh mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang yang pernah atau sedang mengikuti program magang industri (MBKM, Magang Reguler 1 Semester, maupun 2 Semester).
              </p>
            </div>

            <div className="skylearn-card p-6 bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-[#0F172A] flex items-center gap-2.5 text-base">
                <Building className="h-5 w-5 text-[#3B82F6]" />
                Bagaimana jika magang lebih dari sekali?
              </h3>
              <p className="mt-2.5 leading-relaxed text-sm">
                Kamu dapat mengisi form ulasan lagi untuk perusahaan atau periode semester yang berbeda. Sistem mengizinkan pengisian lebih dari satu kali selama kombinasinya berbeda.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
