"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GraduationCap, BarChart3, X, AlertCircle } from "lucide-react";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Tutup popup jika user menekan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md transition-all">
        <div className="w-full flex h-16 sm:h-20 items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group">
            <div className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-[12px] sm:rounded-[16px] bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25 group-hover:bg-[#1D4ED8] transition-all group-hover:scale-105">
              <GraduationCap className="h-5 w-5 sm:h-7 sm:w-7" />
            </div>
            <div>
              <div className="flex items-center">
                <span className="font-display font-extrabold text-[#0F172A] tracking-tight text-base sm:text-xl">
                  Intern<span className="text-[#3B82F6]">View</span>
                </span>
              </div>
              <p className="text-xs text-[#475569] hidden sm:block font-body">
                Portal Evaluasi & Pengalaman Magang Mahasiswa JTI Polinema
              </p>
            </div>
          </Link>

          {/* Right Actions — Tombol Dashboard */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-[10px] sm:rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#334155] hover:bg-[#EFF6FF] hover:border-[#93C5FD] hover:text-[#1D4ED8] transition-all active:scale-95 cursor-pointer shadow-2xs"
            >
              <BarChart3 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#3B82F6]" />
              <span>Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* POP-UP PERINGATAN SIMPLE */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs transition-opacity duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-[24px] bg-white p-6 sm:p-7 text-center shadow-xl border border-[#E2E8F0] transform transition-all animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Tombol Close */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors cursor-pointer"
              aria-label="Tutup popup"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Ikon Peringatan */}
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#FEF3C7] text-[#D97706] mb-3.5">
              <AlertCircle className="h-7 w-7" />
            </div>

            {/* Pesan Peringatan Singkat */}
            <h3 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
              Halaman ini masih dalam pengembangan
            </h3>

            {/* Tombol Kembali */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="skylearn-btn-primary w-full h-11 text-sm font-bold shadow-sm shadow-[#3B82F6]/20 cursor-pointer"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
