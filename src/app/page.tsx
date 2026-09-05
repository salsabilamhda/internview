import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Clock,
  ShieldCheck,
  Award,
  ArrowRight,
  GraduationCap,
  Building2,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  MessageSquareHeart,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "InternView — Portal Ulasan Pengalaman Magang Mahasiswa | JTI Polinema",
  description:
    "Platform evaluasi dan ulasan pengalaman magang mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang secara transparan, objektif, dan 100% anonim.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#3B82F6] selection:text-white">
      <Navbar />

      {/* HERO SECTION — Skylearn Warmly Bright Aesthetic */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#DBEAFE]/40 via-white to-white pt-14 pb-20 px-5 sm:px-8 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-white px-4 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-xs mb-6">
            <Sparkles className="h-4 w-4 text-[#FBBF24]" />
            <span>Platform Evaluasi & Pengalaman Magang Mahasiswa</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
            Ceritakan Pengalaman <br />
            <span className="text-[#3B82F6]">Magang Industri Anda</span>
          </h1>

          {/* Description */}
          <p className="mt-5 text-base sm:text-lg text-[#475569] font-body leading-relaxed max-w-2xl mx-auto">
            Bantu sesama mahasiswa mengenal dinamika industri yang sesungguhnya dan bantu kampus mengevaluasi kualitas mitra magang secara objektif, aman, dan 100% anonim.
          </p>

          {/* Main Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/review"
              className="skylearn-btn-primary w-full sm:w-auto text-base font-bold px-8 h-14 shadow-lg shadow-[#3B82F6]/25 group"
            >
              <span>Tulis Ulasan Sekarang</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#manfaat"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-[16px] border border-[#CBD5E1] bg-white px-6 h-14 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-all"
            >
              Pelajari Manfaat
            </a>
          </div>

          {/* Quick Value Highlights */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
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
        </div>
      </section>

      {/* SECTION: KENAPA ULASANMU BERHARGA? */}
      <section id="manfaat" className="py-20 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="skylearn-pill bg-[#DBEAFE] text-[#1D4ED8] text-xs font-bold border border-[#BFDBFE] mb-2">
              Dampak Nyata
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
              Mengapa Ceritamu Sangat Berharga?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475569] font-body">
              Setiap patah kata pengalaman yang kamu bagikan menjadi referensi nyata dan membawa dampak positif bagi sesama.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="skylearn-card p-7 bg-[#F8FAFC] flex flex-col items-start border border-[#E2E8F0]">
              <div className="flex h-13 w-13 items-center justify-center rounded-[18px] bg-[#DBEAFE] text-[#1D4ED8] mb-5">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Membantu Rekan Mahasiswa
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed font-body">
                Memberikan gambaran transparan mengenai kultur kerja, bimbingan mentor, beban kerja, dan skill yang benar-benar dibutuhkan di perusahaan tujuan.
              </p>
            </div>

            <div className="skylearn-card p-7 bg-[#F8FAFC] flex flex-col items-start border border-[#E2E8F0]">
              <div className="flex h-13 w-13 items-center justify-center rounded-[18px] bg-[#DCFCE7] text-[#16A34A] mb-5">
                <Building2 className="h-7 w-7" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Evaluasi Kualitas Mitra
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed font-body">
                Membantu pihak jurusan dan pengelola program magang mengevaluasi kesesuaian tempat magang mitra dengan kompetensi akademik mahasiswa.
              </p>
            </div>

            <div className="skylearn-card p-7 bg-[#F8FAFC] flex flex-col items-start border border-[#E2E8F0]">
              <div className="flex h-13 w-13 items-center justify-center rounded-[18px] bg-[#FEF3C7] text-[#D97706] mb-5">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#0F172A]">
                Aman & Terlindungi
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed font-body">
                NIM Anda hanya digunakan untuk mencegah duplikasi data oleh sistem dan tidak akan pernah ditampilkan ke publik ataupun pihak luar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: 3 LANGKAH MUDAH */}
      <section className="py-18 px-5 sm:px-8 bg-[#F8FAFC]/60 border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="skylearn-pill bg-[#FEF3C7] text-[#D97706] text-xs font-bold border border-[#FDE68A] mb-2">
              Proses Sederhana
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
              Hanya 3 Langkah Cepat
            </h2>
            <p className="mt-2 text-sm text-[#475569] font-body">
              Tanpa prosedur pendaftaran akun yang rumit, kamu bisa langsung berbagi cerita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[22px] bg-white p-6 border border-[#E2E8F0] shadow-sm flex flex-col">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#DBEAFE] font-display font-black text-sm text-[#1D4ED8] mb-4">
                01
              </span>
              <h4 className="font-display font-bold text-base text-[#0F172A]">Pilih Tempat Magang</h4>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 font-body leading-relaxed">
                Pilih perusahaan dari daftar mitra atau masukkan nama perusahaan magangmu jika belum terdaftar.
              </p>
            </div>

            <div className="rounded-[22px] bg-white p-6 border border-[#E2E8F0] shadow-sm flex flex-col">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#FEF3C7] font-display font-black text-sm text-[#D97706] mb-4">
                02
              </span>
              <h4 className="font-display font-bold text-base text-[#0F172A]">Beri Penilaian & Ulasan</h4>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 font-body leading-relaxed">
                Tentukan rating kepuasan dan tulis ulasan jujur minimal 50 karakter tentang apa yang kamu lalui.
              </p>
            </div>

            <div className="rounded-[22px] bg-white p-6 border border-[#E2E8F0] shadow-sm flex flex-col">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#DCFCE7] font-display font-black text-sm text-[#16A34A] mb-4">
                03
              </span>
              <h4 className="font-display font-bold text-base text-[#0F172A]">Kirim & Selesai!</h4>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 font-body leading-relaxed">
                Ulasan berhasil tersimpan dan langsung berkontribusi bagi evaluasi magang di Polinema.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="skylearn-pill bg-[#FEF3C7] text-[#D97706] text-xs font-bold border border-[#FDE68A] mb-2">
              <HelpCircle className="h-3.5 w-3.5" /> Bantuan & FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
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
                <Building2 className="h-5 w-5 text-[#3B82F6]" />
                Bagaimana jika magang lebih dari sekali?
              </h3>
              <p className="mt-2.5 leading-relaxed text-sm">
                Kamu dapat mengisi form ulasan lagi untuk perusahaan atau periode semester yang berbeda. Sistem mengizinkan pengisian lebih dari satu kali selama kombinasinya berbeda.
              </p>
            </div>

            <div className="skylearn-card p-6 bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-[#0F172A] flex items-center gap-2.5 text-base">
                <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
                Apakah identitas saya aman?
              </h3>
              <p className="mt-2.5 leading-relaxed text-sm">
                Sangat aman. NIM kamu dienkripsi secara aman dan hanya digunakan untuk validasi satu mahasiswa per periode agar tidak terjadi duplikasi.
              </p>
            </div>

            <div className="skylearn-card p-6 bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-[#0F172A] flex items-center gap-2.5 text-base">
                <Clock className="h-5 w-5 text-[#FBBF24]" />
                Berapa lama waktu pengisian?
              </h3>
              <p className="mt-2.5 leading-relaxed text-sm">
                Rata-rata mahasiswa hanya membutuhkan waktu 3 hingga 5 menit untuk memilih opsi dan menceritakan pengalamannya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL BOTTOM CTA BANNER */}
      <section className="pb-20 px-5 sm:px-8 bg-white">
        <div className="mx-auto max-w-4xl rounded-[28px] bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] p-8 sm:p-12 text-center text-white shadow-xl shadow-[#3B82F6]/20">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-xs px-4 py-1 text-xs font-bold text-white mb-4">
            <MessageSquareHeart className="h-4 w-4" />
            <span>Suaramu Menginspirasi Sesama</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-display font-black tracking-tight leading-snug">
            Sudah Menyelesaikan Periode Magang?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#DBEAFE] max-w-xl mx-auto font-body">
            Luangkan 3 menit sekarang untuk berbagi cerita. Ulasan objektifmu adalah panduan paling berharga bagi mahasiswa lainnya.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/review"
              className="inline-flex items-center justify-center gap-2 rounded-[16px] bg-white px-8 py-4 text-base font-bold text-[#1D4ED8] shadow-md hover:bg-[#F8FAFC] transition-all hover:scale-105 active:scale-95"
            >
              <span>Mulai Tulis Ulasan</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
