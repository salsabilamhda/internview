import Link from "next/link";
import { GraduationCap, ShieldCheck, LockKeyhole, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25 group-hover:bg-[#1D4ED8] transition-all group-hover:scale-105">
            <GraduationCap className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-[#0F172A] tracking-tight text-lg sm:text-xl">
                Ulasan Magang
              </span>
              <span className="skylearn-pill bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold border border-[#BFDBFE]">
                JTI Polinema
              </span>
            </div>
            <p className="text-xs text-[#475569] hidden sm:block font-body">
              Portal Pengalaman Industri & Riset Skripsi
            </p>
          </div>
        </Link>

        {/* Right Actions & Badges */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-bold text-[#16A34A] border border-[#BBF7D0]">
            <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
            <span>100% Anonim</span>
          </div>

          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-2 text-sm font-semibold text-[#475569] hover:text-[#1D4ED8] hover:border-[#3B82F6] hover:bg-[#DBEAFE]/40 transition-all active:scale-95"
          >
            <LockKeyhole className="h-4 w-4 text-[#3B82F6]" />
            <span>Portal Admin</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
