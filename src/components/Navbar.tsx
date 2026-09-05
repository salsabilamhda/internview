import Link from "next/link";
import { GraduationCap, ShieldCheck, LockKeyhole, PenLine } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="flex h-11 sm:h-12 w-11 sm:w-12 items-center justify-center rounded-[16px] bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25 group-hover:bg-[#1D4ED8] transition-all group-hover:scale-105">
            <GraduationCap className="h-6 sm:h-7 w-6 sm:w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-[#0F172A] tracking-tight text-base sm:text-xl">
                Ulasan Magang
              </span>
              <span className="skylearn-pill bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold border border-[#BFDBFE]">
                JTI Polinema
              </span>
            </div>
            <p className="text-xs text-[#475569] hidden sm:block font-body">
              Portal Evaluasi & Pengalaman Magang Mahasiswa
            </p>
          </div>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden lg:flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1.5 text-xs font-bold text-[#16A34A] border border-[#BBF7D0]">
            <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
            <span>100% Anonim</span>
          </div>

          <Link
            href="/review"
            className="inline-flex items-center gap-2 rounded-[14px] bg-[#3B82F6] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#1D4ED8] shadow-sm shadow-[#3B82F6]/20 transition-all active:scale-95"
          >
            <PenLine className="h-3.5 sm:h-4 w-3.5 sm:w-4" />
            <span>Tulis Ulasan</span>
          </Link>

          <Link
            href="/admin"
            className="flex items-center gap-1.5 sm:gap-2 rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#1D4ED8] hover:border-[#3B82F6] hover:bg-[#DBEAFE]/40 transition-all active:scale-95"
            title="Panel Admin"
          >
            <LockKeyhole className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-[#3B82F6]" />
            <span className="hidden sm:inline">Admin</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
