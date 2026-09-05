"use client";

import { useState } from "react";
import Link from "next/link";
import { InternshipReview, SentimentType } from "@/types/database";
import {
  updateGoldLabelAction,
  exportReviewsCsvAction,
} from "@/lib/actions/review-actions";
import {
  Download,
  Search,
  Filter,
  Users,
  Building,
  Star,
  FileSpreadsheet,
  CheckCircle2,
  Tag,
  ArrowLeft,
  Sparkles,
  Loader2,
  Lock,
} from "lucide-react";

interface AdminDashboardProps {
  initialReviews: InternshipReview[];
}

export default function AdminDashboard({ initialReviews }: AdminDashboardProps) {
  const [reviews, setReviews] = useState<InternshipReview[]>(initialReviews);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");
  const [selectedRating, setSelectedRating] = useState<string>("all");
  const [goldFilter, setGoldFilter] = useState<string>("all");

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Daftar unik industri & periode untuk filter
  const uniqueIndustries = Array.from(
    new Set(reviews.map((r) => r.industry?.name || r.custom_industry_name || "Lainnya"))
  ).filter(Boolean);

  const uniquePeriods = Array.from(new Set(reviews.map((r) => r.period))).filter(Boolean);

  // Metrik Statistik
  const totalReviews = reviews.length;
  const uniqueStudents = new Set(reviews.map((r) => r.nim)).size;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
    : "0.0";
  const goldLabeledCount = reviews.filter((r) => r.is_gold_labeled).length;

  // Filter Data
  const filteredReviews = reviews.filter((r) => {
    const industryName = r.industry?.name || r.custom_industry_name || "";
    const matchesSearch =
      r.nim.includes(searchQuery) ||
      r.review.toLowerCase().includes(searchQuery.toLowerCase()) ||
      industryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.division.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesIndustry =
      selectedIndustry === "all" || industryName === selectedIndustry;

    const matchesPeriod = selectedPeriod === "all" || r.period === selectedPeriod;

    const matchesRating =
      selectedRating === "all" || r.rating.toString() === selectedRating;

    const matchesGold =
      goldFilter === "all" ||
      (goldFilter === "gold" && r.is_gold_labeled) ||
      (goldFilter === "non-gold" && !r.is_gold_labeled);

    return (
      matchesSearch && matchesIndustry && matchesPeriod && matchesRating && matchesGold
    );
  });

  // Handler Update Gold Label
  const handleToggleGold = async (
    reviewId: string,
    currentGold: boolean,
    currentLabel: SentimentType | null = null
  ) => {
    setUpdatingId(reviewId);
    const newGold = !currentGold;
    const newLabel = newGold ? currentLabel || "positif" : null;

    const res = await updateGoldLabelAction(reviewId, newGold, newLabel);
    if (res.success) {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, is_gold_labeled: newGold, manual_label: newLabel }
            : r
        )
      );
    }
    setUpdatingId(null);
  };

  const handleChangeLabel = async (reviewId: string, label: SentimentType) => {
    setUpdatingId(reviewId);
    const res = await updateGoldLabelAction(reviewId, true, label);
    if (res.success) {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, is_gold_labeled: true, manual_label: label }
            : r
        )
      );
    }
    setUpdatingId(null);
  };

  // Handler Export CSV
  const handleExportCsv = async () => {
    setIsExporting(true);
    try {
      const res = await exportReviewsCsvAction();
      if (res.success && res.data) {
        const blob = new Blob([res.data.csvString], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", res.data.filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header Controls (Skylearn Navigation Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Form Publik
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0F172A]">
            Panel Kelola Dataset Magang
          </h1>
          <p className="text-sm text-[#475569] font-body mt-0.5">
            Pusat monitoring data, kurasi nama industri, anotasi gold test set, dan ekspor dataset skripsi.
          </p>
        </div>

        <div>
          <button
            onClick={handleExportCsv}
            disabled={isExporting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-[16px] bg-[#22C55E] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#22C55E]/20 hover:bg-[#16A34A] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span>Export CSV Dataset (Colab)</span>
          </button>
        </div>
      </div>

      {/* STATISTIK RINGKAS — Skylearn Soft Cards with Distinct Accents */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Ulasan: Sky Accent */}
        <div className="skylearn-card p-5 flex items-center gap-4 bg-white">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#DBEAFE] text-[#1D4ED8]">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#475569]">Total Ulasan</p>
            <p className="text-2xl font-display font-extrabold text-[#0F172A]">{totalReviews}</p>
          </div>
        </div>

        {/* Mahasiswa Unik: Berry Accent */}
        <div className="skylearn-card p-5 flex items-center gap-4 bg-white">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#F3E8FF] text-[#A855F7]">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#475569]">Mahasiswa Unik</p>
            <p className="text-2xl font-display font-extrabold text-[#0F172A]">{uniqueStudents}</p>
          </div>
        </div>

        {/* Rata-rata Rating: Sun Accent */}
        <div className="skylearn-card p-5 flex items-center gap-4 bg-white">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#FEF3C7] text-[#D97706]">
            <Star className="h-6 w-6 fill-[#FBBF24] text-[#D97706]" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#475569]">Rata-rata Rating</p>
            <p className="text-2xl font-display font-extrabold text-[#0F172A]">{averageRating} / 5</p>
          </div>
        </div>

        {/* Gold Test Set: Leaf Accent */}
        <div className="skylearn-card p-5 flex items-center gap-4 bg-white">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#DCFCE7] text-[#16A34A]">
            <Tag className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#475569]">Gold Test Set</p>
            <p className="text-2xl font-display font-extrabold text-[#0F172A]">{goldLabeledCount}</p>
          </div>
        </div>
      </div>

      {/* FILTER & PENCARIAN (Skylearn 20px Card) */}
      <div className="skylearn-card p-5 space-y-4 bg-white">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan NIM, kata kunci ulasan, nama industri, atau divisi..."
              className="skylearn-input pl-11 h-12 text-sm"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Industri */}
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="skylearn-input h-12 text-xs w-auto cursor-pointer"
            >
              <option value="all">Semua Industri ({uniqueIndustries.length})</option>
              {uniqueIndustries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            {/* Periode */}
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="skylearn-input h-12 text-xs w-auto cursor-pointer"
            >
              <option value="all">Semua Periode</option>
              {uniquePeriods.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            {/* Rating */}
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="skylearn-input h-12 text-xs w-auto cursor-pointer"
            >
              <option value="all">Semua Rating</option>
              <option value="5">Bintang 5 ★</option>
              <option value="4">Bintang 4 ★</option>
              <option value="3">Bintang 3 ★</option>
              <option value="2">Bintang 2 ★</option>
              <option value="1">Bintang 1 ★</option>
            </select>

            {/* Gold Filter */}
            <select
              value={goldFilter}
              onChange={(e) => setGoldFilter(e.target.value)}
              className="skylearn-input h-12 text-xs w-auto cursor-pointer"
            >
              <option value="all">Semua Status Anotasi</option>
              <option value="gold">Gold Test Set Saja</option>
              <option value="non-gold">Bukan Gold Test Set</option>
            </select>
          </div>
        </div>
      </div>

      {/* TABEL DATASET ULASAN */}
      <div className="skylearn-card overflow-hidden bg-white">
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between">
          <span className="text-sm font-display font-bold text-[#0F172A]">
            Daftar Ulasan Mahasiswa ({filteredReviews.length} data)
          </span>
          <span className="skylearn-pill bg-[#F1F5F9] text-[#475569] text-xs">
            <Lock className="h-3 w-3" /> NIM terproteksi untuk akun admin
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#475569] font-body">
            <thead className="bg-[#F8FAFC] text-xs font-display font-bold text-[#475569] uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="py-4 px-5">No</th>
                <th className="py-4 px-5">NIM</th>
                <th className="py-4 px-5">Industri & Posisi</th>
                <th className="py-4 px-5">Periode</th>
                <th className="py-4 px-5 text-center">Rating</th>
                <th className="py-4 px-5 min-w-[280px]">Ulasan Mahasiswa</th>
                <th className="py-4 px-5 text-center">Gold Test Set</th>
                <th className="py-4 px-5 text-center">Label Manual</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-[#94A3B8] text-sm">
                    Belum ada ulasan yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((item, idx) => {
                  const isUpdating = updatingId === item.id;
                  const industryTitle =
                    item.industry?.name || item.custom_industry_name || "Lainnya";

                  return (
                    <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-4 px-5 text-[#94A3B8]">{idx + 1}</td>
                      <td className="py-4 px-5 font-mono font-bold text-[#0F172A]">
                        {item.nim}
                      </td>
                      <td className="py-4 px-5">
                        <div className="font-display font-bold text-[#0F172A]">
                          {industryTitle}
                          {item.custom_industry_name && (
                            <span className="ml-1.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] px-2 py-0.5 text-[10px] font-bold">
                              Kustom
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#94A3B8] mt-0.5">{item.division}</div>
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap text-xs">{item.period}</td>
                      <td className="py-4 px-5 text-center">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#D97706] border border-[#FDE68A]">
                          <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#D97706]" />
                          {item.rating}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <p className="leading-relaxed text-[#0F172A] line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">
                          {item.review}
                        </p>
                        <span className="text-[11px] text-[#94A3B8] mt-1 block">
                          {item.review.length} karakter
                        </span>
                      </td>

                      {/* Toggle Gold Test Set (Skylearn Pill Button) */}
                      <td className="py-4 px-5 text-center whitespace-nowrap">
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() =>
                            handleToggleGold(item.id, item.is_gold_labeled, item.manual_label)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                            item.is_gold_labeled
                              ? "bg-[#DCFCE7] text-[#16A34A] hover:bg-[#BBF7D0]"
                              : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                          }`}
                        >
                          {isUpdating ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : item.is_gold_labeled ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                              <span>Gold Set</span>
                            </>
                          ) : (
                            <span>Set Gold</span>
                          )}
                        </button>
                      </td>

                      {/* Pilihan Label Manual */}
                      <td className="py-4 px-5 text-center whitespace-nowrap">
                        {item.is_gold_labeled ? (
                          <select
                            disabled={isUpdating}
                            value={item.manual_label || "positif"}
                            onChange={(e) =>
                              handleChangeLabel(item.id, e.target.value as SentimentType)
                            }
                            className="rounded-[10px] border border-[#BFDBFE] bg-[#DBEAFE]/40 px-2.5 py-1 text-xs font-bold text-[#1D4ED8] focus:outline-hidden cursor-pointer"
                          >
                            <option value="positif">Positif</option>
                            <option value="netral">Netral</option>
                            <option value="negatif">Negatif</option>
                          </select>
                        ) : (
                          <span className="text-xs text-[#94A3B8] italic">Weak Label</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
