"use client";

import { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, ArrowRight, RotateCcw, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export default function SuksesPage() {
  useEffect(() => {
    // Animasi Confetti Skylearn: Sky, Sun, Leaf, Berry colors
    const duration = 1.6 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#3B82F6", "#FBBF24", "#22C55E", "#A855F7"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#3B82F6", "#FBBF24", "#22C55E", "#A855F7"],
      });

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-5 py-16 bg-[#F8FAFC]/50">
        <div className="mx-auto max-w-lg w-full text-center">
          {/* Skylearn Large Panel (28px radius, soft elevation) */}
          <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-8 sm:p-10 shadow-lg shadow-[#0F172A]/5">
            {/* Success Leaf Icon Container */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] bg-[#DCFCE7] text-[#16A34A] shadow-md shadow-[#22C55E]/15">
              <CheckCircle2 className="h-11 w-11" />
            </div>

            <div className="mt-6 flex justify-center">
              <span className="skylearn-pill bg-[#FEF3C7] text-[#D97706] text-xs font-bold border border-[#FDE68A]">
                <Sparkles className="h-3.5 w-3.5" /> Ulasan Berhasil Diterima
              </span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
              Terima Kasih Banyak!
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#475569] font-body leading-relaxed">
              Pengalaman berharga yang kamu bagikan telah berhasil dicatat untuk mendukung dataset evaluasi dan analisis sentimen skripsi JTI Polinema.
            </p>

            <div className="mt-6 rounded-[18px] border border-[#BBF7D0] bg-[#DCFCE7]/70 p-4 text-xs text-[#16A34A] text-left flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <span className="font-display font-bold text-sm text-[#14532D]">Privasimu Tetap Nomor Satu</span>
                <p className="mt-0.5 text-xs text-[#166534] font-body">
                  NIM kamu tersimpan aman sebagai identifier validasi internal dan tidak akan pernah ditampilkan pada laporan publik.
                </p>
              </div>
            </div>

            {/* Opsi Pengisian Tambahan Sesuai PRD Seksi 6 */}
            <div className="mt-8 border-t border-[#E2E8F0] pt-6">
              <p className="text-sm font-display font-bold text-[#0F172A] mb-3 flex items-center justify-center gap-2">
                <HeartHandshake className="h-4 w-4 text-[#3B82F6]" />
                Punya pengalaman magang di industri lain?
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/#form-ulasan"
                  className="skylearn-btn-primary w-full sm:w-auto text-sm font-bold h-12 px-6"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Kirim Ulasan Lain</span>
                </Link>

                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] px-6 h-12 text-sm font-semibold text-[#475569] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A] transition-all"
                >
                  <span>Kembali ke Beranda</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
