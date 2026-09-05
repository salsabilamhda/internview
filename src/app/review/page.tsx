import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewForm from "@/components/ReviewForm";
import { getIndustries, PERIOD_OPTIONS, DIVISION_OPTIONS } from "@/lib/data-service";
import { ArrowLeft, Sparkles, ShieldCheck, Clock } from "lucide-react";

export const metadata = {
  title: "Form Ulasan Pengalaman Magang | InternView JTI Polinema",
  description:
    "Bagikan ulasan dan pengalaman magang Anda secara anonim dan aman untuk membantu evaluasi mitra industri dan referensi mahasiswa.",
};

export default async function ReviewPage() {
  const industries = await getIndustries();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]/50 selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14 px-5 sm:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Back to Home navigation */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#1D4ED8] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>

          {/* Form Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-3.5 py-1 text-xs font-bold text-[#1D4ED8] shadow-xs mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
              <span>Form Pengalaman Mahasiswa</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A] tracking-tight">
              Ceritakan Pengalaman Magangmu
            </h1>
            <p className="text-sm text-[#475569] mt-2 font-body max-w-lg mx-auto">
              Pilih tempat magangmu dan berikan gambaran jujur tentang pengalaman yang kamu lalui. Ulasanmu bersifat 100% anonim.
            </p>

            {/* Quick Micro Badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-[#E2E8F0]">
                <Clock className="h-3.5 w-3.5 text-[#3B82F6]" /> 3–5 Menit Pengisian
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 border border-[#E2E8F0]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" /> Identitas Terproteksi
              </span>
            </div>
          </div>

          {/* Review Form Component */}
          <ReviewForm
            industries={industries}
            periods={PERIOD_OPTIONS}
            divisions={DIVISION_OPTIONS}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
