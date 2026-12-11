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
  AlertTriangle,
  Loader2,
  ChevronDown,
  Check,
  X,
  MapPin,
  Star,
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
  const [isPeriodOpen, setIsPeriodOpen] = useState(false);
  const periodRef = useRef<HTMLDivElement>(null);
  const [isDivisionOpen, setIsDivisionOpen] = useState(false);
  const divisionRef = useRef<HTMLDivElement>(null);
  const [customIndustryName, setCustomIndustryName] = useState("");
  const [branch, setBranch] = useState("");

  const selectedIndustry = useMemo(() => {
    return industries.find((i) => i.id === industryId);
  }, [industries, industryId]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (periodRef.current && !periodRef.current.contains(event.target as Node)) {
        setIsPeriodOpen(false);
      }
      if (divisionRef.current && !divisionRef.current.contains(event.target as Node)) {
        setIsDivisionOpen(false);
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

  // Pop Up Peringatan Validasi (Mandatory Fields)
  interface ValidationErrorItem {
    targetId: string;
    fieldLabel: string;
    errorMessage: string;
  }
  const [validationErrors, setValidationErrors] = useState<ValidationErrorItem[]>([]);
  const [showValidationModal, setShowValidationModal] = useState(false);

  const handleGoToField = (targetId: string) => {
    setShowValidationModal(false);
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLButtonElement) {
          el.focus();
        }
      }
    }, 150);
  };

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

    // Kumpulkan seluruh kolom mandatory yang belum terisi
    const errors: ValidationErrorItem[] = [];

    // 1. NIM (Wajib)
    if (!nim || !nim.trim()) {
      errors.push({
        targetId: "nim",
        fieldLabel: "Nomor Induk Mahasiswa (NIM)",
        errorMessage: "NIM wajib diisi minimal 8 digit angka.",
      });
    } else if (nim.trim().length < 8) {
      errors.push({
        targetId: "nim",
        fieldLabel: "Nomor Induk Mahasiswa (NIM)",
        errorMessage: `NIM saat ini ${nim.trim().length} digit. Format NIM harus minimal 8 digit angka.`,
      });
    }

    // 2. Perusahaan / Industri Mitra (Wajib)
    if (!industryId) {
      errors.push({
        targetId: "industry",
        fieldLabel: "Perusahaan / Industri Mitra",
        errorMessage: "Pilih nama industri atau perusahaan tempat kamu magang.",
      });
    } else if (isCustomIndustry && (!customIndustryName || customIndustryName.trim().length < 2)) {
      errors.push({
        targetId: "custom_industry",
        fieldLabel: "Nama Perusahaan / Instansi (Lainnya)",
        errorMessage: "Tuliskan nama perusahaan atau instansi tempat magangmu.",
      });
    }

    // 3. Periode Magang (Wajib)
    if (!period) {
      errors.push({
        targetId: "period-button",
        fieldLabel: "Periode Magang",
        errorMessage: "Pilih periode waktu magang Anda.",
      });
    }

    // 4. Divisi / Posisi Magang (Wajib)
    if (!division) {
      errors.push({
        targetId: "division-button",
        fieldLabel: "Divisi / Posisi Magang",
        errorMessage: "Pilih divisi atau posisi kerja selama magang.",
      });
    } else if (isCustomDivision && (!customDivisionName || customDivisionName.trim().length < 2)) {
      errors.push({
        targetId: "custom_division",
        fieldLabel: "Nama Posisi / Peran Magang (Lainnya)",
        errorMessage: "Tuliskan peran kerja atau posisi spesifik kamu.",
      });
    }

    // 5. Ulasan Pengalaman Magang (Wajib, Minimal 50 Karakter)
    if (!review.trim()) {
      errors.push({
        targetId: "review",
        fieldLabel: "Ceritakan Pengalamanmu (Ulasan)",
        errorMessage: "Ulasan wajib diisi minimal 50 karakter.",
      });
    } else if (review.trim().length < 50) {
      errors.push({
        targetId: "review",
        fieldLabel: "Ceritakan Pengalamanmu (Ulasan)",
        errorMessage: `Ulasan baru ${review.trim().length} karakter. Kurang ${50 - review.trim().length} karakter lagi agar memenuhi syarat minimal 50 karakter.`,
      });
    }

    // 6. Rating Kepuasan Magang (Wajib)
    if (rating === 0) {
      errors.push({
        targetId: "rating-section",
        fieldLabel: "Tingkat Kepuasan Magang",
        errorMessage: "Pilih salah satu tingkat kepuasan (Kurang memuaskan, Cukup, atau Memuaskan).",
      });
    }

    // 7. Pernyataan Kejujuran (Wajib)
    if (!consent) {
      errors.push({
        targetId: "consent-checkbox",
        fieldLabel: "Pernyataan Kejujuran",
        errorMessage: "Centang kotak persetujuan kejujuran pengisian ulasan.",
      });
    }

    // Jika ada kolom mandatory yang belum lengkap, munculkan Pop Up Peringatan!
    if (errors.length > 0) {
      setValidationErrors(errors);
      setShowValidationModal(true);
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        nim: nim.trim(),
        industry_id: industryId,
        branch: branch.trim() || undefined,
        custom_industry_name: isCustomIndustry ? customIndustryName.trim() : undefined,
        period,
        division: isCustomDivision ? customDivisionName.trim() : division,
        rating,
        satisfaction_rating: rating,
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
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      {/* SECTION 1: Nomor Induk Mahasiswa */}
      <div className="skylearn-card p-6 sm:p-7 relative z-10">
        <div className="flex items-center gap-2.5 sm:gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 shrink-0 aspect-square items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
            1
          </span>
          <label
            htmlFor="nim"
            className="text-base sm:text-lg font-display font-bold text-[#0F172A] cursor-pointer"
          >
            Nomor Induk Mahasiswa (NIM) <span className="text-[#F87171]">*</span>
          </label>
        </div>

        <div className="mt-5 space-y-4">
          <div>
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
              placeholder="Masukkan NIM..."
              className="skylearn-input h-12 text-base placeholder:text-[#94A3B8]"
            />

            {/* Catatan Penjelas Privasi & Fungsi NIM */}
            <div className="mt-2.5 flex items-center gap-2 rounded-[12px] bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5 text-xs text-[#475569] font-body leading-relaxed">
              <ShieldCheck className="h-4 w-4 text-[#2563EB] shrink-0" />
              <p>
                NIM hanya digunakan untuk validasi anti-spam dan tidak akan ditampilkan ke publik maupun perusahaan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Informasi Magang */}
      <div
        className={`skylearn-card p-6 sm:p-7 relative transition-all ${
          isDropdownOpen || isPeriodOpen || isDivisionOpen ? "z-30" : "z-20"
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 shrink-0 aspect-square items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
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
            <div className="relative z-20" ref={dropdownRef}>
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
                  placeholder="Ketik untuk mencari nama perusahaan..."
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
                        <span>Mitra Aktif Magang 2026/2027 (Terverifikasi)</span>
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
                        <span>Seluruh Mitra Kerjasama & Industri Lainnya</span>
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
                          setIndustrySearch("Lainnya");
                          setIsDropdownOpen(false);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-xs font-semibold text-[#1D4ED8] hover:bg-[#DBEAFE] transition-colors"
                      >
                        <span>Pilih &quot;Lainnya&quot;</span>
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
                placeholder="Nama perusahaan atau instansi..."
                className="skylearn-input h-12 bg-white"
              />
              <p className="mt-1.5 text-xs text-[#64748B] font-body">
                Nama perusahaan baru akan dicatat pada sistem.
              </p>
            </div>
          )}

          {/* Lokasi / Cabang Tempat Magang (Usulan Dosen Pembimbing - Opsional, PRD v1.5 Seksi 8 & 14) */}
          <div>
            <label htmlFor="branch" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#3B82F6]" />
                Lokasi / Kantor Cabang Tempat Magang
              </span>
              <span className="text-[11px] font-normal text-[#64748B] bg-[#F1F5F9] px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
                Opsional
              </span>
            </label>
            <input
              id="branch"
              type="text"
              maxLength={150}
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="Masukkan lokasi atau kantor cabang..."
              className="skylearn-input h-12 text-sm placeholder:text-[#94A3B8]"
            />
            <p className="mt-1 text-xs text-[#64748B] font-body">
              Diisi terutama jika perusahaan memiliki banyak kantor cabang agar ulasan mewakili lokasi yang tepat.
            </p>
          </div>

          {/* Periode Magang & Bidang/Divisi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
            {/* Periode Magang */}
            <div className={`relative ${isPeriodOpen ? "z-30" : "z-10"}`} ref={periodRef}>
              <label htmlFor="period-button" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#3B82F6]" />
                Periode Magang <span className="text-[#F87171]">*</span>
              </label>
              <button
                id="period-button"
                type="button"
                onClick={() => {
                  setIsPeriodOpen((prev) => !prev);
                  setIsDivisionOpen(false);
                  setIsDropdownOpen(false);
                }}
                className="skylearn-input h-12 w-full flex items-center justify-between text-sm bg-white cursor-pointer px-3.5 text-left shadow-xs transition-colors hover:border-[#93C5FD]"
                title={period || "Pilih Periode Magang"}
              >
                <span className={`truncate flex-1 mr-2 font-normal ${period ? "text-[#0F172A]" : "text-[#94A3B8]"}`}>
                  {period || "Pilih Periode Magang"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 ${
                    isPeriodOpen ? "rotate-180 text-[#1D4ED8]" : ""
                  }`}
                />
              </button>

              {isPeriodOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 max-h-60 overflow-y-auto rounded-[14px] border border-[#CBD5E1] bg-white shadow-xl z-50 py-1.5 divide-y divide-[#F1F5F9] animate-in fade-in zoom-in-95 duration-150">
                  {periods.map((p) => {
                    const isSelected = period === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPeriod(p);
                          setIsPeriodOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                          isSelected
                            ? "bg-[#EFF6FF] text-[#1D4ED8] font-medium"
                            : "text-[#1E293B] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span>{p}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Divisi / Posisi Magang */}
            <div className={`relative ${isDivisionOpen ? "z-30" : "z-10"}`} ref={divisionRef}>
              <label htmlFor="division-button" className="block text-sm font-display font-bold text-[#0F172A] mb-1.5 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#3B82F6]" />
                Divisi / Posisi Magang <span className="text-[#F87171]">*</span>
              </label>
              <button
                id="division-button"
                type="button"
                onClick={() => {
                  setIsDivisionOpen((prev) => !prev);
                  setIsPeriodOpen(false);
                  setIsDropdownOpen(false);
                }}
                className="skylearn-input h-12 w-full flex items-center justify-between text-sm bg-white cursor-pointer px-3.5 text-left shadow-xs transition-colors hover:border-[#93C5FD]"
                title={division || "-- Pilih Posisi / Bidang Kerja --"}
              >
                <span className={`truncate flex-1 mr-2 font-normal ${division ? "text-[#0F172A]" : "text-[#94A3B8]"}`}>
                  {division || "-- Pilih Posisi / Bidang Kerja --"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 ${
                    isDivisionOpen ? "rotate-180 text-[#1D4ED8]" : ""
                  }`}
                />
              </button>

              {isDivisionOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 max-h-64 overflow-y-auto rounded-[14px] border border-[#CBD5E1] bg-white shadow-xl z-50 py-1.5 divide-y divide-[#F1F5F9] animate-in fade-in zoom-in-95 duration-150">
                  {divisions.map((d) => {
                    const isSelected = division === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setDivision(d);
                          setIsDivisionOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                          isSelected
                            ? "bg-[#EFF6FF] text-[#1D4ED8] font-medium"
                            : "text-[#1E293B] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <span className="pr-2">{d}</span>
                        {isSelected && <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" />}
                      </button>
                    );
                  })}
                </div>
              )}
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
                placeholder="Nama posisi atau peran magang..."
                className="skylearn-input h-12 bg-white"
              />
              <p className="mt-1.5 text-xs text-[#64748B] font-body">
                Tuliskan peran kerja atau posisi spesifik yang kamu jalani selama magang.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: Ulasan Pengalaman (PRD v1.5 Seksi 10) */}
      <div className="skylearn-card p-6 sm:p-7 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 border-b border-[#E2E8F0] pb-3.5">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex h-7 w-7 shrink-0 aspect-square items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8]">
              3
            </span>
            <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A]">
              Ceritakan Pengalamanmu
            </h2>
          </div>
          <span className="self-start sm:self-auto pl-[38px] sm:pl-0 shrink-0">
            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] px-3 py-0.5 text-xs font-normal whitespace-nowrap">
              Minimal 50 Karakter
            </span>
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <div className="relative">
            <textarea
              id="review"
              rows={5}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Tuliskan pengalaman magangmu di sini..."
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

      {/* SECTION 4: Rating Kepuasan Pengalaman Magang (PRD v1.5 Seksi 9) */}
      <div id="rating-section" className="skylearn-card p-6 sm:p-7 relative z-0">
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 border-b border-[#E2E8F0] pb-3.5">
          <span className="flex h-7 w-7 shrink-0 aspect-square items-center justify-center rounded-full bg-[#DBEAFE] font-display font-bold text-xs text-[#1D4ED8] mt-0.5 sm:mt-0">
            4
          </span>
          <div className="flex-1 min-w-0">
            <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A] leading-snug">
              Seberapa puas kamu dengan pengalaman magangmu di industri ini?
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5 font-body">
              Pilih salah satu tingkat kepuasan di bawah ini sesuai pengalaman pribadi kamu.
            </p>
          </div>
        </div>

        {/* 3 Pilihan Rating Kepuasan dengan Label Teks Jelas (PRD v1.5 Seksi 9) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5" role="radiogroup" aria-label="Tingkat Kepuasan Magang">
          {[
            {
              val: 1,
              title: "Kurang memuaskan",
              desc: "Pengalaman magang kurang memenuhi ekspektasi",
            },
            {
              val: 2,
              title: "Cukup",
              desc: "Pengalaman magang standar atau cukup memadai",
            },
            {
              val: 3,
              title: "Memuaskan",
              desc: "Pengalaman magang positif dan memuaskan",
            },
          ].map((item) => {
            const isSelected = rating === item.val;

            return (
              <button
                type="button"
                key={item.val}
                onClick={() => setRating(item.val)}
                className={`relative flex flex-col items-center justify-center p-4 rounded-[18px] border-2 text-center transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#3B82F6] bg-[#EFF6FF] shadow-sm shadow-[#3B82F6]/10 ring-2 ring-[#3B82F6]/20"
                    : "border-[#E2E8F0] bg-white hover:border-[#93C5FD] hover:bg-[#F8FAFC]"
                }`}
                role="radio"
                aria-checked={isSelected}
              >
                {/* Checkmark jika terpilih */}
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#3B82F6] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}

                {/* Deretan Bintang Sesuai Nilai */}
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(item.val)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        isSelected
                          ? "fill-[#F59E0B] text-[#F59E0B]"
                          : "fill-[#FBBF24] text-[#D97706]"
                      }`}
                    />
                  ))}
                </div>

                {/* Label Teks Sesuai PRD v1.5 */}
                <span className={`text-sm font-display font-bold ${
                  isSelected ? "text-[#1D4ED8]" : "text-[#0F172A]"
                }`}>
                  {item.title}
                </span>

                <span className="text-[11px] text-[#64748B] mt-1 font-body leading-tight">
                  {item.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 5: Pernyataan Kejujuran (PRD v1.5 Seksi 9 & 13) */}
      <div className="skylearn-card p-5 sm:p-6 relative z-0">
        <label className="flex items-start sm:items-center gap-3 cursor-pointer select-none">
          <input
            id="consent-checkbox"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="h-5 w-5 mt-0.5 sm:mt-0 rounded-[6px] border-[#CBD5E1] text-[#3B82F6] focus:ring-[#3B82F6] cursor-pointer shrink-0"
          />
          <span className="text-xs sm:text-sm font-medium text-[#334155] font-body leading-relaxed">
            Saya mengisi ulasan dan penilaian ini sesuai pengalaman pribadi saya secara jujur dan objektif untuk evaluasi kegiatan magang.
          </span>
        </label>
      </div>

      {/* Tombol Kirim Ulasan */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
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

      {/* POP UP PERINGATAN (Modal Peringatan Kolom Mandatory Belum Lengkap) */}
      {showValidationModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-validation-title"
          onClick={() => setShowValidationModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl border border-[#E2E8F0] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup X */}
            <button
              type="button"
              onClick={() => setShowValidationModal(false)}
              className="absolute top-4 right-4 p-2 text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-full transition-colors cursor-pointer"
              title="Tutup peringatan"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Modal */}
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF2F2] border border-[#FEE2E2] text-[#EF4444]">
                <AlertTriangle className="h-6 w-6 text-[#EF4444]" />
              </div>
              <div className="flex-1 min-w-0 pr-6">
                <h3
                  id="modal-validation-title"
                  className="text-base sm:text-lg font-display font-bold text-[#0F172A] leading-snug"
                >
                  Kolom Wajib Belum Lengkap
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5 font-body">
                  Ada {validationErrors.length} kolom wajib yang belum diisi atau belum memenuhi syarat:
                </p>
              </div>
            </div>

            {/* Daftar Kolom yang Belum Diisi */}
            <div className="mt-4.5 space-y-2 max-h-[250px] overflow-y-auto pr-1">
              {validationErrors.map((err, idx) => (
                <div
                  key={idx}
                  onClick={() => handleGoToField(err.targetId)}
                  className="flex items-start gap-2.5 p-3 rounded-[14px] bg-[#FEF2F2] border border-[#FECACA] hover:bg-[#FEE2E2] transition-colors cursor-pointer group"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EF4444] text-white text-[10px] font-bold mt-0.5">
                    !
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-display font-bold text-[#991B1B] group-hover:text-[#7F1D1D] flex items-center justify-between">
                      <span>{err.fieldLabel}</span>
                      <span className="text-[10px] font-semibold text-[#B91C1C] opacity-80 group-hover:opacity-100">
                        Isi &rarr;
                      </span>
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#B91C1C] mt-0.5 font-body leading-relaxed">
                      {err.errorMessage}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tombol Aksi */}
            <div className="mt-5 pt-3 border-t border-[#F1F5F9] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (validationErrors.length > 0) {
                    handleGoToField(validationErrors[0].targetId);
                  } else {
                    setShowValidationModal(false);
                  }
                }}
                className="w-full h-11 rounded-[14px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-display font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Lengkapi Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POP UP PERINGATAN (Modal Pesan Error Server / Duplikasi Ulasan) */}
      {errorMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/50 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-server-error-title"
          onClick={() => setErrorMessage(null)}
        >
          <div
            className="relative w-full max-w-md rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl border border-[#FCA5A5] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup X */}
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="absolute top-4 right-4 p-2 text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-full transition-colors cursor-pointer"
              title="Tutup peringatan"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Modal (Tengah Atas) */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FEE2E2] border border-[#FECACA] text-[#EF4444] mb-3.5 shadow-xs">
                <AlertCircle className="h-7 w-7 text-[#EF4444]" />
              </div>
              <h3
                id="modal-server-error-title"
                className="text-base sm:text-lg font-display font-bold text-[#0F172A] leading-snug"
              >
                Periksa data Anda:
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 font-body leading-relaxed max-w-sm mx-auto">
                {errorMessage}
              </p>
            </div>

            {/* Tombol Aksi (Tengah Bawah) */}
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex justify-center">
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                className="w-full sm:w-auto min-w-[140px] h-11 px-8 rounded-[14px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-display font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Mengerti</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
