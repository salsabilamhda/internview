"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Industry } from "@/types/database";
import { submitReviewAction } from "@/lib/actions/review-actions";
import {
  Building2,
  Calendar,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronDown,
  Check,
  X,
} from "lucide-react";

interface ReviewFormProps {
  industries: Industry[];
  periods: string[];
  divisions: string[];
}


export default function ReviewForm({ industries, periods, divisions }: ReviewFormProps) {
  const router = useRouter();

  // Form State
  const [nim, setNim] = useState("");
  const [industryId, setIndustryId] = useState("");
  const [industrySearch, setIndustrySearch] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [customIndustryName, setCustomIndustryName] = useState("");

  const selectedIndustry = useMemo(() => {
    return industries.find((i) => i.id === industryId);
  }, [industries, industryId]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const [period, setPeriod] = useState(periods[0] || "Januari - Juni 2025");
  const [division, setDivision] = useState("");
  const [customDivisionName, setCustomDivisionName] = useState("");
  const isCustomDivision = division === "Lainnya";
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [review, setReview] = useState("");
  const [consent, setConsent] = useState(false);

  // Status & Error States
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Deteksi  // Apakah user memilih "Lainnya"
  const isCustomIndustry =
    industryId === "custom" ||
    industryId === "00000000-0000-0000-0000-000000000001" ||
    industries.find((i) => i.id === industryId)?.name.toLowerCase().includes("lainnya");

  // Filter pencarian industri untuk kemudahan memilih dari 880+ industri
  const filteredIndustries = useMemo(() => {
    if (!industrySearch.trim()) return industries;
    const q = industrySearch.toLowerCase();
    return industries.filter(
      (ind) =>
        ind.name.toLowerCase().includes(q) ||
        ind.name.toLowerCase().includes("lainnya")
    );
  }, [industries, industrySearch]);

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
      setErrorMessage("Pilih divisi atau posisi kerja yang kamu jalani selama magang.");
      return;
    }
    if (isCustomDivision && (!customDivisionName || customDivisionName.trim().length < 2)) {
      setErrorMessage("Tuliskan posisi atau peran kerjamu selama magang.");
      return;
    }
    if (rating === 0) {
      setErrorMessage("Silakan pilih rating bintang terlebih dahulu.");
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
        division: isCustomDivision ? customDivisionName.trim() : division,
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
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Alert Error Message Gentle Coral */}
      {errorMessage && (
        <div className="rounded-[18px] border-2 border-[#F87171] bg-[#FEE2E2] p-4 text-[#0F172A] text-sm flex items-start gap-3 animate-in fade-in duration-200">
          <AlertCircle className="h-5 w-5 text-[#F87171] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-display font-bold text-[#0F172A] text-sm">Periksa data Anda:</p>
            <p className="text-xs sm:text-sm text-[#475569] mt-0.5 font-body">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* SECTION 1: Identitas Mahasiswa */}
      <div className="skylearn-card p-6 sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
            1
          </span>
          <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
            Identitas Mahasiswa
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="nim" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5">
              Nomor Induk Mahasiswa (NIM) <span className="text-[#F87171]">*</span>
            </label>
            <input
              id="nim"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              required
              maxLength={15}
              value={nim}
              onKeyDown={(e) => {
                if (
                  !/^\d$/.test(e.key) &&
                  !["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter"].includes(e.key) &&
                  !e.ctrlKey &&
                  !e.metaKey
                ) {
                  e.preventDefault();
                }
              }}
              onChange={(e) => setNim(e.target.value.replace(/\D/g, ""))}
              placeholder="Contoh: 2141720099"
              className="skylearn-input h-12 text-base placeholder:text-[#94A3B8]"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: Informasi Magang */}
      <div className="skylearn-card p-6 sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
            2
          </span>
          <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
            Tempat & Waktu Magang
          </h2>
        </div>

        <div className="mt-5 space-y-4">
          {/* Industri Tempat Magang */}
          <div>
            <label htmlFor="industry" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#3B82F6]" />
              Perusahaan / Industri Mitra <span className="text-[#F87171]">*</span>
            </label>

            {/* Unified Searchable Combobox (Gabungan Search & Select) */}
            <div className="relative" ref={dropdownRef}>
              <div className="relative flex items-center">
                <input
                  id="industry"
                  type="text"
                  autoComplete="off"
                  value={
                    isDropdownOpen
                      ? industrySearch
                      : selectedIndustry
                      ? selectedIndustry.name
                      : industrySearch
                  }
                  onChange={(e) => {
                    setIndustrySearch(e.target.value);
                    if (!isDropdownOpen) setIsDropdownOpen(true);
                  }}
                  onFocus={() => {
                    setIsDropdownOpen(true);
                  }}
                  placeholder="Ketik nama perusahaan untuk mencari (misal: PLN, Telkom, dsb)..."
                  className="skylearn-input h-12 pr-16 text-sm cursor-text bg-white"
                />

                <div className="absolute right-2.5 flex items-center gap-1 text-[#94A3B8]">
                  {(industrySearch || industryId) && (
                    <button
                      type="button"
                      onClick={() => {
                        setIndustryId("");
                        setIndustrySearch("");
                        setIsDropdownOpen(true);
                      }}
                      className="p-1 hover:text-[#475569] rounded-md transition-colors"
                      title="Hapus pencarian"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    className="p-1 hover:text-[#475569] rounded-md transition-colors"
                    title="Buka daftar industri"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180 text-[#1D4ED8]" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Popover Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 max-h-72 overflow-y-auto rounded-[14px] border border-[#CBD5E1] bg-white shadow-xl z-50 py-1.5 divide-y divide-[#F1F5F9] animate-in fade-in zoom-in-95 duration-150">
                  {/* Opsi Khusus: Lainnya / Perlu Kurasi */}
                  {filteredIndustries
                    .filter((ind) => ind.id === "00000000-0000-0000-0000-000000000001")
                    .map((ind) => {
                      const isSelected = industryId === ind.id;
                      return (
                        <div
                          key={ind.id}
                          onClick={() => {
                            setIndustryId(ind.id);
                            setIndustrySearch(ind.name);
                            setIsDropdownOpen(false);
                          }}
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer transition-colors flex items-center justify-between ${
                            isSelected
                              ? "bg-[#DBEAFE] text-[#1D4ED8]"
                              : "bg-[#F8FAFC] text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>✏️</span>
                            <span>{ind.name}</span>
                            <span className="text-[10px] font-normal text-[#64748B] bg-white border border-[#E2E8F0] px-1.5 py-0.5 rounded">Input Manual</span>
                          </span>
                          {isSelected && <Check className="h-4 w-4 text-[#1D4ED8]" />}
                        </div>
                      );
                    })}

                  {/* Kelompok Mitra Aktif Terbaru Semester 7 */}
                  {filteredIndustries.some((ind) => ind.is_recent && ind.id !== "00000000-0000-0000-0000-000000000001") && (
                    <div className="py-1">
                      <div className="px-3.5 py-1 text-[11px] font-bold text-[#1D4ED8] bg-[#EFF6FF] flex items-center justify-between">
                        <span>⭐ Mitra Aktif Magang 2026/2027 (Terverifikasi)</span>
                        <span className="text-[10px] font-normal text-[#3B82F6]">
                          {filteredIndustries.filter((i) => i.is_recent && i.id !== "00000000-0000-0000-0000-000000000001").length} mitra
                        </span>
                      </div>
                      {filteredIndustries
                        .filter((ind) => ind.is_recent && ind.id !== "00000000-0000-0000-0000-000000000001")
                        .map((ind) => {
                          const isSelected = industryId === ind.id;
                          return (
                            <div
                              key={ind.id}
                              onClick={() => {
                                setIndustryId(ind.id);
                                setIndustrySearch(ind.name);
                                setIsDropdownOpen(false);
                              }}
                              className={`px-3.5 py-2 text-xs sm:text-sm cursor-pointer transition-colors flex items-center justify-between ${
                                isSelected
                                  ? "bg-[#DBEAFE] font-semibold text-[#1D4ED8]"
                                  : "text-[#1E293B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                              }`}
                            >
                              <span>{ind.name}</span>
                              {isSelected && <Check className="h-4 w-4 text-[#1D4ED8]" />}
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {/* Kelompok Daftar Mitra Kerjasama Lainnya */}
                  {filteredIndustries.some((ind) => !ind.is_recent && ind.id !== "00000000-0000-0000-0000-000000000001") && (
                    <div className="py-1">
                      <div className="px-3.5 py-1 text-[11px] font-bold text-[#475569] bg-[#F8FAFC] flex items-center justify-between">
                        <span>🏢 Seluruh Mitra Kerjasama & Industri Lainnya</span>
                        <span className="text-[10px] font-normal text-[#94A3B8]">
                          {filteredIndustries.filter((i) => !i.is_recent && i.id !== "00000000-0000-0000-0000-000000000001").length} mitra
                        </span>
                      </div>
                      {filteredIndustries
                        .filter((ind) => !ind.is_recent && ind.id !== "00000000-0000-0000-0000-000000000001")
                        .map((ind) => {
                          const isSelected = industryId === ind.id;
                          return (
                            <div
                              key={ind.id}
                              onClick={() => {
                                setIndustryId(ind.id);
                                setIndustrySearch(ind.name);
                                setIsDropdownOpen(false);
                              }}
                              className={`px-3.5 py-2 text-xs sm:text-sm cursor-pointer transition-colors flex items-center justify-between ${
                                isSelected
                                  ? "bg-[#DBEAFE] font-semibold text-[#1D4ED8]"
                                  : "text-[#1E293B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                              }`}
                            >
                              <span>{ind.name}</span>
                              {isSelected && <Check className="h-4 w-4 text-[#1D4ED8]" />}
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {/* Jika tidak ditemukan hasil pencarian */}
                  {filteredIndustries.length === 0 && (
                    <div className="px-4 py-4 text-center">
                      <p className="text-xs text-[#64748B]">
                        Tidak ditemukan industri dengan kata kunci &quot;{industrySearch}&quot;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setIndustryId("00000000-0000-0000-0000-000000000001");
                          setIndustrySearch("Lainnya / Perlu Kurasi");
                          setIsDropdownOpen(false);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
                      >
                        <span>✏️ Pilih &quot;Lainnya / Perlu Kurasi&quot;</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Input Nama Industri Kustom (Opsi Lainnya) */}
          {isCustomIndustry && (
            <div className="rounded-[16px] border border-[#BFDBFE] bg-[#DBEAFE]/40 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <label htmlFor="custom_industry" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#3B82F6]" />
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
                className="skylearn-input h-12 bg-white"
              />
              <p className="mt-1.5 text-xs text-[#64748B] font-body">
                Nama perusahaan akan diverifikasi dan ditambahkan ke daftar industri.
              </p>
            </div>
          )}

          {/* Periode Magang & Bidang/Divisi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="period" className="block text-sm font-display font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#3B82F6]" />
                Periode Magang <span className="text-[#F87171]">*</span>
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

          {/* Input Posisi Kustom (Jika memilih opsi Lainnya) */}
          {isCustomDivision && (
            <div className="rounded-[16px] border border-[#BFDBFE] bg-[#DBEAFE]/40 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <label htmlFor="custom_division" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#3B82F6]" />
                Tuliskan Posisi / Peran Magangmu <span className="text-[#F87171]">*</span>
              </label>
              <input
                id="custom_division"
                type="text"
                required
                maxLength={100}
                value={customDivisionName}
                onChange={(e) => setCustomDivisionName(e.target.value)}
                placeholder="Contoh: Game Developer, Content Creator, Technical Writer, IT Consultant, dsb"
                className="skylearn-input h-12 bg-white"
              />
              <p className="mt-1.5 text-xs text-[#64748B] font-body">
                Tuliskan peran kerja atau posisi spesifik yang kamu jalani selama magang.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: Ulasan Pengalaman */}
      <div className="skylearn-card p-6 sm:p-7">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
              3
            </span>
            <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
              Ceritakan Pengalamanmu
            </h2>
          </div>
          <span className="rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] px-3 py-1 text-xs font-normal">
            Minimal 50 Karakter
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <div className="relative">
            <textarea
              required
              rows={5}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Ceritakan pengalaman magangmu secara jujur, seperti suasana kerja, bimbingan mentor, atau tugas yang kamu kerjakan (minimal 50 karakter)..."
              className="skylearn-input text-base placeholder:text-[#94A3B8] resize-y min-h-[140px] leading-relaxed"
            />
          </div>

          {/* Progress Bar Karakter */}
          <div className="flex flex-col gap-1.5 pt-1">
            <div className="flex items-center justify-between text-xs text-[#64748B]">
              <span className="font-body font-normal">
                Jumlah karakter:{" "}
                <span className={isReviewLengthValid ? "text-[#16A34A]" : "text-[#64748B]"}>
                  {reviewCharCount} karakter
                </span>
              </span>

              {isReviewLengthValid ? (
                <span className="flex items-center gap-1 text-[#16A34A] font-normal">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Minimal 50 karakter terpenuhi
                </span>
              ) : (
                <span className="font-normal">
                  Kurang {50 - reviewCharCount} karakter lagi
                </span>
              )}
            </div>

            {/* Skylearn Progress Track */}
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

      {/* SECTION 4: Rating Pengalaman */}
      <div className="skylearn-card p-6 sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
            4
          </span>
          <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
            Rating Pengalaman Magang
          </h2>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6 py-1">
          {[1, 2, 3].map((star) => {
            const activeVal = hoverRating !== null ? hoverRating : rating;
            const isSelected = activeVal > 0 && star <= activeVal;

            return (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(null)}
                className="p-1 focus:outline-hidden cursor-pointer transition-transform hover:scale-115"
                aria-label={`Beri nilai bintang ${star}`}
              >
                <svg
                  viewBox="-1 -1 26 26"
                  className={`h-11 w-11 sm:h-12 sm:w-12 transition-colors duration-150 ${
                    isSelected
                      ? "text-[#F59E0B] fill-[#F59E0B]"
                      : "text-[#94A3B8] fill-none hover:text-[#F59E0B]"
                  }`}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="butt"
                  strokeLinejoin="miter"
                  strokeMiterlimit="5"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 5: Pernyataan Singkat */}
      <div className="skylearn-card p-5 sm:p-6">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="h-5 w-5 rounded-[6px] border-[#CBD5E1] text-[#3B82F6] focus:ring-[#3B82F6] cursor-pointer shrink-0"
          />
          <span className="text-xs sm:text-sm font-medium text-[#334155] font-body">
            Saya menyatakan bahwa ulasan ini adalah pengalaman pribadi saya yang sesungguhnya secara jujur dan objektif.
          </span>
        </label>
      </div>

      {/* Tombol Kirim Ulasan */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading || !isReviewLengthValid || !consent || rating === 0}
          className="skylearn-btn-primary w-full h-14 text-base font-bold tracking-wide cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Menyimpan Ulasan...</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-5 w-5" />
              <span>Kirim Ulasan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
