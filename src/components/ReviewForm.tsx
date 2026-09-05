"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Industry } from "@/types/database";
import { submitReviewAction } from "@/lib/actions/review-actions";
import {
  Building2,
  Calendar,
  Briefcase,
  Star,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
  Sparkles,
  Lock,
  HeartHandshake,
} from "lucide-react";

interface ReviewFormProps {
  industries: Industry[];
  periods: string[];
  divisions: string[];
}

const RATING_LABELS: Record<number, { label: string; desc: string; color: string }> = {
  1: { label: "Kurang Pas", desc: "Banyak hal yang belum sesuai harapan", color: "text-[#F87171]" },
  2: { label: "Perlu Peningkatan", desc: "Pengalaman belajar masih banyak kendala", color: "text-[#D97706]" },
  3: { label: "Cukup Baik", desc: "Standar, pengalaman berjalan berimbang", color: "text-[#FBBF24]" },
  4: { label: "Puas & Bermanfaat", desc: "Lingkungan kerja dan bimbingan mendukung", color: "text-[#22C55E]" },
  5: { label: "Sangat Berkesan!", desc: "Sangat direkomendasikan untuk mahasiswa lain", color: "text-[#3B82F6]" },
};

export default function ReviewForm({ industries, periods, divisions }: ReviewFormProps) {
  const router = useRouter();

  // Form State
  const [nim, setNim] = useState("");
  const [industryId, setIndustryId] = useState("");
  const [customIndustryName, setCustomIndustryName] = useState("");
  const [period, setPeriod] = useState(periods[2] || "Ganjil 2025/2026");
  const [division, setDivision] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [review, setReview] = useState("");
  const [consent, setConsent] = useState(false);

  // Status & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Deteksi apakah opsi "Lainnya" dipilih
  const isCustomIndustry =
    industryId === "custom" ||
    industryId === "00000000-0000-0000-0000-000000000001" ||
    industries.find((i) => i.id === industryId)?.name.toLowerCase().includes("lainnya");

  // Perhitungan Karakter Ulasan
  const reviewCharCount = review.trim().length;
  const isReviewLengthValid = reviewCharCount >= 50;
  const progressPercent = Math.min(100, Math.round((reviewCharCount / 50) * 100));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validasi Sisi Klien Sederhana (Dengan nada ramah Skylearn)
    if (!nim || nim.length < 8) {
      setErrorMessage("Yuk periksa kembali NIM kamu. Format NIM biasanya minimal 8 digit angka.");
      return;
    }
    if (!industryId) {
      setErrorMessage("Pilih nama industri atau perusahaan tempat kamu magang ya.");
      return;
    }
    if (isCustomIndustry && (!customIndustryName || customIndustryName.trim().length < 2)) {
      setErrorMessage("Tuliskan nama perusahaan atau instansi tempat magangmu.");
      return;
    }
    if (!division) {
      setErrorMessage("Pilih divisi atau bidang kerja yang kamu jalani selama magang.");
      return;
    }
    if (!isReviewLengthValid) {
      setErrorMessage(`Ulasanmu baru ${reviewCharCount} karakter. Yuk ceritakan sedikit lagi sampai minimal 50 karakter!`);
      return;
    }
    if (!consent) {
      setErrorMessage("Jangan lupa centang persetujuan etika sebelum mengirim ulasan.");
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        nim: nim.trim(),
        industry_id: industryId,
        custom_industry_name: isCustomIndustry ? customIndustryName.trim() : undefined,
        period,
        division,
        rating,
        review: review.trim(),
        consent,
      };

      const result = await submitReviewAction(payload);

      if (!result.success) {
        setErrorMessage(result.message);
        setIsLoading(false);
        return;
      }

      // Berhasil -> arahkan ke halaman terima kasih / sukses
      router.push("/sukses");
    } catch {
      setErrorMessage("Koneksi sedang terganggu sejenak. Silakan coba klik tombol kirim lagi ya.");
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* 1. Banner Jaminan Privasi 100% Anonim (Skylearn Sky-Soft & Rounded 20px) */}
      <div className="relative overflow-hidden rounded-[20px] border border-[#BFDBFE] bg-[#DBEAFE]/70 p-6 shadow-xs">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/25">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-display font-bold text-[#0F172A]">
                Jaminan 100% Anonim & Rahasia
              </h3>
              <span className="skylearn-pill bg-white text-[#1D4ED8] text-xs font-bold border border-[#BFDBFE]">
                Privasi Terlindungi
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] font-body">
              NIM kamu <strong>hanya digunakan sebagai identifier internal</strong> untuk memastikan ulasan berasal dari mahasiswa JTI Polinema yang sah dan mencegah entri ganda. NIM kamu <strong>tidak akan pernah dipublikasikan</strong> dan tidak berdampak pada nilai akademikmu.
            </p>
          </div>
        </div>
      </div>

      {/* Alert Error Message Gentle Coral (Skylearn Soft Coral, Bukan Merah Galak) */}
      {errorMessage && (
        <div className="rounded-[18px] border-2 border-[#F87171] bg-[#FEE2E2] p-5 text-[#0F172A] text-sm flex items-start gap-3.5 animate-in fade-in slide-in-from-top-2 duration-200">
          <AlertCircle className="h-6 w-6 text-[#F87171] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-display font-bold text-[#0F172A] text-base">Periksa Sebentar Yuk:</p>
            <p className="text-sm text-[#475569] mt-0.5 font-body">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* SECTION 1: Identitas Mahasiswa */}
      <div className="skylearn-card p-7 sm:p-8">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-sm text-[#1D4ED8]">
            1
          </span>
          <h2 className="text-lg font-display font-bold text-[#0F172A]">
            Identitas Mahasiswa
          </h2>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="nim" className="block text-sm font-display font-bold text-[#0F172A] mb-2">
              Nomor Induk Mahasiswa (NIM) <span className="text-[#F87171]">*</span>
            </label>
            <input
              id="nim"
              type="text"
              inputMode="numeric"
              required
              maxLength={15}
              value={nim}
              onChange={(e) => setNim(e.target.value.replace(/\D/g, ""))}
              placeholder="Contoh: 2141720099"
              className="skylearn-input h-14 text-lg placeholder:text-[#94A3B8]"
            />
            <p className="mt-2 text-xs text-[#475569] flex items-center gap-1.5 font-body">
              <Info className="h-4 w-4 text-[#3B82F6]" /> Khusus mahasiswa aktif atau alumni magang JTI Polinema.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: Informasi Magang */}
      <div className="skylearn-card p-7 sm:p-8">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-sm text-[#1D4ED8]">
            2
          </span>
          <h2 className="text-lg font-display font-bold text-[#0F172A]">
            Tempat & Waktu Magang
          </h2>
        </div>

        <div className="mt-6 space-y-5">
          {/* Industri Tempat Magang */}
          <div>
            <label htmlFor="industry" className="block text-sm font-display font-bold text-[#0F172A] mb-2 flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#3B82F6]" />
              Perusahaan / Industri Mitra <span className="text-[#F87171]">*</span>
            </label>
            <select
              id="industry"
              required
              value={industryId}
              onChange={(e) => setIndustryId(e.target.value)}
              className="skylearn-input h-14 text-base cursor-pointer"
            >
              <option value="">-- Pilih Industri / Perusahaan --</option>
              {industries.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          {/* Input Nama Industri Kustom (Opsi Lainnya) */}
          {isCustomIndustry && (
            <div className="rounded-[16px] border border-[#BFDBFE] bg-[#DBEAFE]/40 p-5 animate-in fade-in slide-in-from-top-2 duration-200">
              <label htmlFor="custom_industry" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#3B82F6]" />
                Tuliskan Nama Perusahaan / Instansimu <span className="text-[#F87171]">*</span>
              </label>
              <input
                id="custom_industry"
                type="text"
                required
                maxLength={150}
                value={customIndustryName}
                onChange={(e) => setCustomIndustryName(e.target.value)}
                placeholder="Contoh: PT Inovasi Maju Digital / Diskominfo Kota Malang"
                className="skylearn-input h-14 bg-white"
              />
              <p className="mt-2 text-xs text-[#475569] font-body">
                Nama ini akan ditinjau dan ditambahkan ke daftar master industri oleh tim peneliti.
              </p>
            </div>
          )}

          {/* Periode Magang & Bidang/Divisi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="period" className="block text-sm font-display font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#3B82F6]" />
                Periode Semester <span className="text-[#F87171]">*</span>
              </label>
              <select
                id="period"
                required
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="skylearn-input h-14 text-base cursor-pointer"
              >
                {periods.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="division" className="block text-sm font-display font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#3B82F6]" />
                Divisi / Posisi Magang <span className="text-[#F87171]">*</span>
              </label>
              <select
                id="division"
                required
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="skylearn-input h-14 text-base cursor-pointer"
              >
                <option value="">-- Pilih Posisi / Bidang Kerja --</option>
                {divisions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Rating Pengalaman (Skylearn Sun Yellow) */}
      <div className="skylearn-card p-7 sm:p-8 text-center">
        <div className="flex items-center justify-center gap-3 border-b border-[#E2E8F0] pb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-sm text-[#1D4ED8]">
            3
          </span>
          <h2 className="text-lg font-display font-bold text-[#0F172A]">
            Rating Pengalaman Magang
          </h2>
        </div>

        <div className="mt-6">
          <p className="text-sm font-body text-[#475569]">
            Bagaimana kesan menyeluruhmu selama berkegiatan di industri tersebut?
          </p>

          <div className="mt-5 flex items-center justify-center gap-2.5 sm:gap-4">
            {[1, 2, 3, 4, 5].map((star) => {
              const activeVal = hoverRating !== null ? hoverRating : rating;
              const isSelected = star <= activeVal;

              return (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  className="group relative p-2.5 transition-transform hover:scale-125 focus:outline-hidden cursor-pointer"
                  aria-label={`Beri nilai bintang ${star}`}
                >
                  <Star
                    className={`h-11 w-11 sm:h-12 sm:w-12 transition-all duration-200 ${
                      isSelected
                        ? "fill-[#FBBF24] text-[#D97706] drop-shadow-md scale-105"
                        : "text-[#CBD5E1] group-hover:text-[#FCD34D]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <span className={`text-base font-display font-bold ${RATING_LABELS[rating]?.color}`}>
              {rating} dari 5 Bintang — {RATING_LABELS[rating]?.label}
            </span>
            <p className="text-xs text-[#475569] mt-1 font-body">
              {RATING_LABELS[rating]?.desc}
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 4: Ulasan Pengalaman (Field Terpenting) */}
      <div className="skylearn-card p-7 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-sm text-[#1D4ED8]">
              4
            </span>
            <h2 className="text-lg font-display font-bold text-[#0F172A] flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#3B82F6]" />
              Ceritakan Pengalamanmu
            </h2>
          </div>
          <span className="skylearn-pill bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] text-xs">
            Wajib • Min. 50 Karakter
          </span>
        </div>

        <div className="mt-6 space-y-4">
          {/* Helper Inspiration Tags (Skylearn Pills) */}
          <div className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
            <span className="font-display font-bold text-[#0F172A] flex items-center gap-1.5">
              💡 Ide topik yang bisa kamu bagikan:
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <span className="skylearn-pill bg-white text-[#475569] border border-[#E2E8F0]">
                Suasana lingkungan kerja
              </span>
              <span className="skylearn-pill bg-white text-[#475569] border border-[#E2E8F0]">
                Bimbingan mentor & rekan kerja
              </span>
              <span className="skylearn-pill bg-white text-[#475569] border border-[#E2E8F0]">
                Kesesuaian tugas dengan bidang studi
              </span>
              <span className="skylearn-pill bg-white text-[#475569] border border-[#E2E8F0]">
                Fasilitas & kultur tim
              </span>
            </div>
            <p className="mt-3 text-xs text-[#475569] italic font-body">
              Gunakan gaya bahasamu sendiri secara santai dan natural. Pengalaman menyenangkan maupun kurang menyenangkan sangat berharga untuk riset ini.
            </p>
          </div>

          <div className="relative">
            <textarea
              required
              rows={6}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Ceritakan bagaimana pengalamanmu selama magang di perusahaan tersebut secara jujur dan apa adanya..."
              className="skylearn-input text-base placeholder:text-[#94A3B8] resize-y min-h-[160px] leading-relaxed"
            />
          </div>

          {/* Skylearn Progress Bar: 8px tall, 999px radius, sky-soft track with leaf fill */}
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#475569] font-body">
                Jumlah karakter:{" "}
                <strong className={isReviewLengthValid ? "text-[#16A34A]" : "text-[#D97706]"}>
                  {reviewCharCount} karakter
                </strong>
              </span>

              {isReviewLengthValid ? (
                <span className="flex items-center gap-1 text-[#16A34A] font-bold text-xs">
                  <CheckCircle2 className="h-4 w-4" /> Syarat minimal 50 karakter terpenuhi!
                </span>
              ) : (
                <span className="text-[#D97706] font-bold text-xs">
                  Kurang {50 - reviewCharCount} karakter lagi
                </span>
              )}
            </div>

            {/* Skylearn 8px Progress Track */}
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#DBEAFE]">
              <div
                className={`h-full transition-all duration-400 ease-out rounded-full ${
                  isReviewLengthValid
                    ? "bg-[#22C55E]"
                    : reviewCharCount > 25
                    ? "bg-[#FBBF24]"
                    : "bg-[#F87171]"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: Persetujuan Etika Penelitian (Informed Consent) */}
      <div className="skylearn-card p-6 sm:p-7">
        <label className="flex items-start gap-4 cursor-pointer group">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5 rounded-[6px] border-[#CBD5E1] text-[#3B82F6] focus:ring-[#3B82F6] cursor-pointer"
          />
          <div className="text-sm leading-relaxed text-[#475569] select-none font-body">
            <span className="font-display font-bold text-[#0F172A] group-hover:text-[#3B82F6] transition-colors text-base block">
              Pernyataan Integritas & Persetujuan Etika
            </span>
            <p className="mt-1">
              Saya menyatakan bahwa ulasan ini adalah pengalaman pribadi saya yang sesungguhnya selama magang, disampaikan dengan itikad baik dan objektif, serta tidak membocorkan informasi rahasia perusahaan (Non-Disclosure Agreement).
            </p>
          </div>
        </label>
      </div>

      {/* Skylearn Big Friendly Button (56px-64px height, 16px radius, active 0.97 scale) */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading || !isReviewLengthValid || !consent}
          className="skylearn-btn-primary w-full h-16 text-lg tracking-wide"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Menyimpan Ulasanmu...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-6 w-6" />
              <span>Kirim Ulasan Pengalaman Magang</span>
            </>
          )}
        </button>
        <p className="mt-3 text-center text-xs text-[#94A3B8] font-body">
          Kontribusi ulasanmu sangat berarti bagi pengembangan kualitas magang mahasiswa JTI Polinema.
        </p>
      </div>
    </form>
  );
}
