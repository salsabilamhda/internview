import { GraduationCap, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 mt-auto">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#3B82F6] text-white shadow-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-display font-bold text-[#0F172A]">
                Jurusan Teknologi Informasi — Politeknik Negeri Malang
              </p>
              <p className="text-xs text-[#475569] font-body mt-0.5">
                Sistem Pengumpulan Dataset Ulasan Pengalaman Magang untuk Analisis Sentimen Skripsi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#475569] font-body max-w-md text-center md:text-right">
            <Shield className="h-4 w-4 text-[#3B82F6] shrink-0 hidden sm:block" />
            <span>
              Data ulasan diperlakukan sebagai data penelitian terenkripsi. NIM hanya digunakan untuk verifikasi internal dan tidak pernah dipublikasikan.
            </span>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E2E8F0] pt-6 text-center text-xs text-[#94A3B8] font-body">
          © {new Date().getFullYear()} Jurusan Teknologi Informasi Polinema. Hak Cipta Dilindungi.
        </div>
      </div>
    </footer>
  );
}
