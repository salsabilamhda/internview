import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BarChart3, ArrowLeft, Construction, Clock, Sparkles } from "lucide-react";

export const metadata = {
  title: "Dashboard | InternView JTI Polinema",
  description: "Halaman dashboard saat ini masih dalam tahap pengembangan.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-5 sm:px-8 py-16 bg-[#F8FAFC]/50">
        <div className="mx-auto max-w-lg w-full text-center">
          <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-8 sm:p-10 shadow-lg shadow-[#0F172A]/5">
            {/* Icon Container */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#DBEAFE] text-[#1D4ED8] shadow-md shadow-[#3B82F6]/15">
              <BarChart3 className="h-10 w-10" />
            </div>

            {/* Status Badge */}
            <div className="mt-6 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] text-[#D97706] text-xs font-bold px-3.5 py-1.5 border border-[#FDE68A]">
                <Construction className="h-3.5 w-3.5" /> Masih Dalam Pengembangan
              </span>
            </div>

            <h1 className="mt-4 text-2xl sm:text-3xl font-display font-black text-[#0F172A] tracking-tight">
              Dashboard
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#475569] font-body leading-relaxed">
              Halaman dashboard saat ini sedang dalam tahap pengembangan dan akan segera dibuka untuk publik setelah pengumpulan ulasan selesai.
            </p>

            <div className="mt-6 rounded-[18px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#64748B] text-left flex items-start gap-3">
              <Clock className="h-4 w-4 text-[#3B82F6] shrink-0 mt-0.5" />
              <div>
                <span className="font-display font-bold text-[#0F172A] text-xs">Segera Hadir</span>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Nantinya Anda dapat melihat statistik evaluasi tempat magang dan persebaran industri secara transparan.
                </p>
              </div>
            </div>

            {/* Button Kembali */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-[16px] bg-[#3B82F6] px-6 h-12 text-sm font-bold text-white hover:bg-[#1D4ED8] shadow-md shadow-[#3B82F6]/20 transition-all hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Beranda</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
