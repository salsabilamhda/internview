import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewForm from "@/components/ReviewForm";
import { getIndustries, PERIOD_OPTIONS, DIVISION_OPTIONS } from "@/lib/data-service";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Form Ulasan Magang | InternView JTI Polinema",
  description: "Formulir pengisian ulasan pengalaman magang mahasiswa JTI Polinema.",
};

export default async function ReviewPage() {
  const industries = await getIndustries();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]/50 selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      <main className="flex-1 py-8 sm:py-12 px-5 sm:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Back to Home navigation */}
          <div className="mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#64748B] hover:text-[#1D4ED8] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>

          {/* Form Header Singkat & To-The-Point */}
          <div className="mb-6 text-left">
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A] tracking-tight">
              Form Pengalaman Magang
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-body">
              Lengkapi data berikut untuk membagikan pengalaman magangmu secara anonim.
            </p>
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
