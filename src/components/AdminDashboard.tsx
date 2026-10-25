"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Industry, InternshipReview, SentimentType } from "@/types/database";
import { exportReviewsCsvAction, updateValidationSampleAction } from "@/lib/actions/review-actions";
import { logoutAdminAction } from "@/lib/actions/auth-actions";
import {
  Download,
  Search,
  Users,
  Building2,
  Star,
  FileSpreadsheet,
  Tag,
  ArrowLeft,
  Loader2,
  Lock,
  GraduationCap,
  X,
  Eye,
  Menu,
  LogOut,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface AdminDashboardProps {
  initialReviews: InternshipReview[];
  initialIndustries?: Industry[];
  adminUsername?: string;
}

type AdminTab = "ulasan" | "mahasiswa" | "perusahaan";

export default function AdminDashboard({
  initialReviews,
  initialIndustries = [],
  adminUsername = "123456",
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("ulasan");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [reviews, setReviews] = useState<InternshipReview[]>(initialReviews);

  // Filter states: Ulasan
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");
  const [selectedRating, setSelectedRating] = useState<string>("all");
  const [selectedValidation, setSelectedValidation] = useState<string>("all");

  // Handler state untuk inline toggle sampel validasi
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Filter states: Mahasiswa
  const [studentSearchQuery, setStudentSearchQuery] = useState("");
  const [selectedStudentForModal, setSelectedStudentForModal] = useState<string | null>(null);

  // Filter states: Perusahaan
  const [companySearchQuery, setCompanySearchQuery] = useState("");
  const [companyTypeFilter, setCompanyTypeFilter] = useState<string>("all");
  const [selectedCompanyForModal, setSelectedCompanyForModal] = useState<string | null>(null);

  // Action states
  const [isExporting, setIsExporting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // ============================================================================
  // DERIVED DATA (PRD v1.5 STATS)
  // ============================================================================

  // Helper untuk membersihkan teks 'Perlu Kurasi'
  const sanitizeCompanyName = (name?: string | null) => {
    if (!name) return "";
    return name.replace(/\s*\/\s*Perlu Kurasi/gi, "").trim();
  };

  const uniqueIndustries = useMemo(() => {
    return Array.from(
      new Set(
        reviews.map(
          (r) => sanitizeCompanyName(r.custom_industry_name || r.industry?.name) || "Lainnya"
        )
      )
    ).filter(Boolean);
  }, [reviews]);

  const uniquePeriods = useMemo(() => {
    return Array.from(new Set(reviews.map((r) => r.period))).filter(Boolean);
  }, [reviews]);

  const totalReviews = reviews.length;
  const uniqueStudentsCount = new Set(reviews.map((r) => r.nim)).size;
  const validationSamplesCount = reviews.filter(
    (r) => r.is_validation_sample || r.is_gold_labeled
  ).length;

  // Skala kepuasan 1-3 sesuai PRD v1.5
  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce(
            (acc, r) => acc + (r.satisfaction_rating || r.rating || 3),
            0
          ) / totalReviews
        ).toFixed(1)
      : "0.0";

  // Toggle sampel validasi independen (PRD v1.5 Seksi 14, 15 & 17.2)
  const handleToggleValidation = async (reviewId: string, isValidation: boolean) => {
    setUpdatingId(reviewId);
    try {
      const rev = reviews.find((r) => r.id === reviewId);
      const indepLabel = isValidation
        ? rev?.independent_label || rev?.manual_label || null
        : null;
      const res = await updateValidationSampleAction(reviewId, isValidation, indepLabel);
      if (res.success) {
        setReviews((prev) =>
          prev.map((r) =>
            r.id === reviewId
              ? {
                  ...r,
                  is_validation_sample: isValidation,
                  is_gold_labeled: isValidation,
                  independent_label: indepLabel,
                  manual_label: indepLabel,
                }
              : r
          )
        );
      }
    } catch (err) {
      console.error("Gagal memperbarui status sampel validasi:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  // Set label dari anotator independen (PRD v1.5 Seksi 17.2)
  const handleSetIndependentLabel = async (
    reviewId: string,
    label: SentimentType | null
  ) => {
    setUpdatingId(reviewId);
    try {
      const res = await updateValidationSampleAction(reviewId, true, label);
      if (res.success) {
        setReviews((prev) =>
          prev.map((r) =>
            r.id === reviewId
              ? {
                  ...r,
                  is_validation_sample: true,
                  is_gold_labeled: true,
                  independent_label: label,
                  manual_label: label,
                }
              : r
          )
        );
      }
    } catch (err) {
      console.error("Gagal menetapkan label anotator:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  // Filter Ulasan
  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const industryName = sanitizeCompanyName(r.custom_industry_name || r.industry?.name);
      const branchName = r.branch || "";
      const matchesSearch =
        r.nim.includes(searchQuery) ||
        r.review.toLowerCase().includes(searchQuery.toLowerCase()) ||
        industryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        branchName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.division.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesIndustry =
        selectedIndustry === "all" || industryName === selectedIndustry;

      const matchesPeriod = selectedPeriod === "all" || r.period === selectedPeriod;

      const currentRating = (r.satisfaction_rating || r.rating || 0).toString();
      const matchesRating =
        selectedRating === "all" || currentRating === selectedRating;

      const isSample = Boolean(r.is_validation_sample || r.is_gold_labeled);
      const matchesValidation =
        selectedValidation === "all" ||
        (selectedValidation === "validation_only" && isSample) ||
        (selectedValidation === "regular" && !isSample);

      return (
        matchesSearch &&
        matchesIndustry &&
        matchesPeriod &&
        matchesRating &&
        matchesValidation
      );
    });
  }, [
    reviews,
    searchQuery,
    selectedIndustry,
    selectedPeriod,
    selectedRating,
    selectedValidation,
  ]);

  // Data Mahasiswa Grouping
  const studentsData = useMemo(() => {
    const map = new Map<string, InternshipReview[]>();
    reviews.forEach((r) => {
      const list = map.get(r.nim) || [];
      list.push(r);
      map.set(r.nim, list);
    });

    const result = Array.from(map.entries()).map(([nim, studentReviews]) => {
      studentReviews.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      const latest = studentReviews[0];
      const avgRating =
        studentReviews.reduce(
          (sum, r) => sum + (r.satisfaction_rating || r.rating || 3),
          0
        ) / studentReviews.length;

      return {
        nim,
        reviews: studentReviews,
        reviewCount: studentReviews.length,
        latestIndustry:
          sanitizeCompanyName(latest.custom_industry_name || latest.industry?.name) || "Lainnya",
        latestPeriod: latest.period,
        latestDivision: latest.division,
        averageRating: Number(avgRating.toFixed(1)),
      };
    });

    return result.sort((a, b) => b.reviewCount - a.reviewCount || a.nim.localeCompare(b.nim));
  }, [reviews]);

  const filteredStudents = useMemo(() => {
    if (!studentSearchQuery.trim()) return studentsData;
    const q = studentSearchQuery.toLowerCase();
    return studentsData.filter(
      (s) =>
        s.nim.toLowerCase().includes(q) ||
        s.latestIndustry.toLowerCase().includes(q) ||
        s.latestDivision.toLowerCase().includes(q) ||
        s.latestPeriod.toLowerCase().includes(q)
    );
  }, [studentsData, studentSearchQuery]);

  // Data Perusahaan Grouping
  const companiesData = useMemo(() => {
    const map = new Map<
      string,
      { name: string; isOfficial: boolean; reviews: InternshipReview[] }
    >();

    initialIndustries.forEach((ind) => {
      const isCustomDefault =
        ind.id === "00000000-0000-0000-0000-000000000001" ||
        ind.name.toLowerCase().includes("kurasi");
      if (!isCustomDefault) {
        const cleaned = sanitizeCompanyName(ind.name);
        map.set(cleaned.toLowerCase().trim(), {
          name: cleaned,
          isOfficial: true,
          reviews: [],
        });
      }
    });

    reviews.forEach((r) => {
      const isCustom = Boolean(
        r.custom_industry_name ||
        r.industry_id === "00000000-0000-0000-0000-000000000001" ||
        r.industry?.name?.toLowerCase().includes("kurasi")
      );
      // Prioritaskan nama kustom yang diketik mahasiswa dan bersihkan teks penampung
      const companyName =
        sanitizeCompanyName(r.custom_industry_name || r.industry?.name) || "Lainnya";
      const key = companyName.toLowerCase().trim();
      const isOfficial = !isCustom;

      if (!map.has(key)) {
        map.set(key, {
          name: companyName,
          isOfficial: isOfficial,
          reviews: [],
        });
      }
      map.get(key)!.reviews.push(r);
    });

    const list = Array.from(map.values()).map((item) => {
      const revs = item.reviews;
      const avg =
        revs.length > 0
          ? revs.reduce(
              (sum, r) => sum + (r.satisfaction_rating || r.rating || 3),
              0
            ) / revs.length
          : 0;

      const divCounts = new Map<string, number>();
      revs.forEach((r) => {
        divCounts.set(r.division, (divCounts.get(r.division) || 0) + 1);
      });
      const topDivisions = Array.from(divCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([div]) => div)
        .slice(0, 2);

      const latestPeriod =
        revs.length > 0
          ? [...revs].sort(
              (a, b) =>
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            )[0].period
          : "-";

      return {
        id: item.name,
        name: item.name,
        isOfficial: item.isOfficial,
        reviews: revs,
        reviewCount: revs.length,
        averageRating: Number(avg.toFixed(1)),
        topDivisions,
        latestPeriod,
      };
    });

    return list.sort(
      (a, b) => b.reviewCount - a.reviewCount || a.name.localeCompare(b.name)
    );
  }, [reviews, initialIndustries]);

  const filteredCompanies = useMemo(() => {
    return companiesData.filter((c) => {
      const matchesSearch =
        !companySearchQuery.trim() ||
        c.name.toLowerCase().includes(companySearchQuery.toLowerCase()) ||
        c.topDivisions.some((d) =>
          d.toLowerCase().includes(companySearchQuery.toLowerCase())
        );

      const matchesType =
        companyTypeFilter === "all" ||
        (companyTypeFilter === "official" && c.isOfficial) ||
        (companyTypeFilter === "custom" && !c.isOfficial);

      return matchesSearch && matchesType;
    });
  }, [companiesData, companySearchQuery, companyTypeFilter]);

  // ============================================================================
  // HANDLERS
  // ============================================================================

  const handleExportCsv = async () => {
    setIsExporting(true);
    try {
      const res = await exportReviewsCsvAction();
      if (res.success && res.data) {
        const blob = new Blob([res.data.csvString], {
          type: "text/csv;charset=utf-8;",
        });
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

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logoutAdminAction();
      window.location.href = "/admin/login";
    } catch {
      window.location.href = "/admin/login";
    }
  };

  const activeStudentReviews = useMemo(() => {
    if (!selectedStudentForModal) return [];
    return (
      studentsData.find((s) => s.nim === selectedStudentForModal)?.reviews || []
    );
  }, [selectedStudentForModal, studentsData]);

  const activeCompanyReviews = useMemo(() => {
    if (!selectedCompanyForModal) return [];
    return (
      companiesData.find((c) => c.name === selectedCompanyForModal)?.reviews || []
    );
  }, [selectedCompanyForModal, companiesData]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#F8FAFC] font-body text-[#0F172A] select-none">
      {/* ======================================================================== */}
      {/* TOP HEADER BAR (SKLEARN LIGHT THEME: Sky & Ink Accents) */}
      {/* ======================================================================== */}
      <header className="h-14 shrink-0 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 sm:px-6 z-30 shadow-2xs">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#DBEAFE] text-[#1D4ED8]">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="flex items-baseline gap-1.5 font-display text-sm sm:text-base font-extrabold tracking-tight">
            <span className="text-[#0F172A]">Intern<span className="text-[#3B82F6]">View</span></span>
            <span className="hidden sm:inline-block rounded-full bg-[#DBEAFE] text-[#1D4ED8] px-2 py-0.2 text-[10px] font-bold">
              JTI Polinema
            </span>
          </div>
        </div>

        {/* Right: Admin Info, Export Button & Logout Button */}
        <div className="flex items-center gap-2.5">
          {adminUsername && (
            <span className="hidden md:inline-block text-xs font-semibold text-[#475569] bg-[#F1F5F9] px-2.5 py-1 rounded-[10px] border border-[#E2E8F0]">
              Admin ({adminUsername})
            </span>
          )}

          <button
            onClick={handleExportCsv}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#22C55E] hover:bg-[#16A34A] px-3 sm:px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            {isExporting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Export CSV</span>
            <span className="sm:hidden">CSV</span>
          </button>

          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            title="Keluar dari Panel Admin"
            className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] px-2.5 sm:px-3 py-1.5 text-xs font-bold text-[#DC2626] transition-all cursor-pointer disabled:opacity-50"
          >
            {isLoggingOut ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <LogOut className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      {/* ======================================================================== */}
      {/* BODY WRAPPER: SIDEBAR + FIXED MAIN CONTENT */}
      {/* ======================================================================== */}
      <div className="flex-1 flex overflow-hidden">
        {/* ====================================================================== */}
        {/* SIDEBAR (SKLEARN STYLE: Surface Elevated with Sky Accents) */}
        {/* ====================================================================== */}
        <aside
          className={`${
            sidebarCollapsed ? "w-16" : "w-60 sm:w-64"
          } shrink-0 bg-white flex flex-col justify-between transition-all duration-200 border-r border-[#E2E8F0] select-none z-20 shadow-2xs`}
        >
          {/* Sisi Sidebar Paling Atas: Tombol Hamburger Toggle (Rata Kiri Sejajar) */}
          <div
            className={`h-12 border-b border-[#E2E8F0] flex items-center ${
              sidebarCollapsed ? "justify-center px-0" : "justify-start px-2"
            }`}
          >
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`${
                sidebarCollapsed ? "p-2" : "px-3 py-2"
              } rounded-[12px] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer flex items-center`}
              title={sidebarCollapsed ? "Tampilkan / Perlebar Sidebar" : "Perkecil Sidebar"}
              aria-label="Toggle Sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* Menu Items List */}
          <div className="flex-1 py-3 px-2 overflow-y-auto space-y-1">
            {!sidebarCollapsed && (
              <div className="px-3 pt-1 pb-2 text-[10px] font-display font-bold uppercase tracking-wider text-[#94A3B8]">
                Menu Utama
              </div>
            )}

            {/* Menu 1: Data Ulasan */}
            <button
              type="button"
              onClick={() => setActiveTab("ulasan")}
              className={`w-full flex items-center ${
                sidebarCollapsed ? "justify-center px-0" : "justify-between px-3"
              } py-2.5 text-xs transition-all cursor-pointer rounded-[12px] ${
                activeTab === "ulasan"
                  ? "bg-[#DBEAFE] text-[#1D4ED8] font-bold shadow-2xs"
                  : "text-[#475569] font-medium hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
              title="Data Ulasan"
            >
              <div className="flex items-center gap-3">
                <FileSpreadsheet
                  className={`h-4 w-4 shrink-0 ${
                    activeTab === "ulasan" ? "text-[#1D4ED8]" : "text-[#475569]"
                  }`}
                />
                {!sidebarCollapsed && <span>Data Ulasan</span>}
              </div>
              {!sidebarCollapsed && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === "ulasan"
                      ? "bg-[#3B82F6] text-white"
                      : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {reviews.length}
                </span>
              )}
            </button>

            {/* Menu 2: Data Mahasiswa */}
            <button
              type="button"
              onClick={() => setActiveTab("mahasiswa")}
              className={`w-full flex items-center ${
                sidebarCollapsed ? "justify-center px-0" : "justify-between px-3"
              } py-2.5 text-xs transition-all cursor-pointer rounded-[12px] ${
                activeTab === "mahasiswa"
                  ? "bg-[#DBEAFE] text-[#1D4ED8] font-bold shadow-2xs"
                  : "text-[#475569] font-medium hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
              title="Data Mahasiswa"
            >
              <div className="flex items-center gap-3">
                <Users
                  className={`h-4 w-4 shrink-0 ${
                    activeTab === "mahasiswa" ? "text-[#1D4ED8]" : "text-[#475569]"
                  }`}
                />
                {!sidebarCollapsed && <span>Data Mahasiswa</span>}
              </div>
              {!sidebarCollapsed && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === "mahasiswa"
                      ? "bg-[#3B82F6] text-white"
                      : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {studentsData.length}
                </span>
              )}
            </button>

            {/* Menu 3: Data Perusahaan */}
            <button
              type="button"
              onClick={() => setActiveTab("perusahaan")}
              className={`w-full flex items-center ${
                sidebarCollapsed ? "justify-center px-0" : "justify-between px-3"
              } py-2.5 text-xs transition-all cursor-pointer rounded-[12px] ${
                activeTab === "perusahaan"
                  ? "bg-[#DBEAFE] text-[#1D4ED8] font-bold shadow-2xs"
                  : "text-[#475569] font-medium hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              }`}
              title="Data Perusahaan"
            >
              <div className="flex items-center gap-3">
                <Building2
                  className={`h-4 w-4 shrink-0 ${
                    activeTab === "perusahaan" ? "text-[#1D4ED8]" : "text-[#475569]"
                  }`}
                />
                {!sidebarCollapsed && <span>Data Perusahaan</span>}
              </div>
              {!sidebarCollapsed && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    activeTab === "perusahaan"
                      ? "bg-[#3B82F6] text-white"
                      : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {companiesData.length}
                </span>
              )}
            </button>
          </div>

          {/* Sidebar Footer: Kembali ke Web Utama */}
          <div className="p-3 border-t border-[#E2E8F0]">
            <Link
              href="/"
              className={`flex items-center ${
                sidebarCollapsed ? "justify-center" : "gap-2.5 px-3"
              } py-2.5 text-xs font-semibold text-[#475569] hover:text-[#1D4ED8] hover:bg-[#DBEAFE]/60 rounded-xl transition-all`}
              title="Kembali ke Beranda"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              {!sidebarCollapsed && <span>Kembali ke Beranda</span>}
            </Link>
          </div>
        </aside>

        {/* ====================================================================== */}
        {/* FIXED MAIN CONTENT CONTAINER (PAGE FIXED, ONLY TABLE SCROLLS) */}
        {/* ====================================================================== */}
        <main className="flex-1 flex flex-col overflow-hidden p-3 sm:p-5 min-w-0 bg-[#F8FAFC]">
          {/* Header Title Card (Fixed, shrink-0) */}
          <div className="shrink-0 mb-3.5 bg-white p-4 rounded-[16px] border border-[#E2E8F0] shadow-2xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-display font-extrabold text-[#0F172A] tracking-tight">
                  {activeTab === "ulasan" && "Data Ulasan Magang Mahasiswa"}
                  {activeTab === "mahasiswa" && "Data Mahasiswa"}
                  {activeTab === "perusahaan" && "Data Perusahaan & Mitra Magang"}
                </h2>
              </div>

              {/* Skylearn Stat Badges (Soft Tints) */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#DBEAFE] border border-[#BFDBFE] text-xs font-bold text-[#1D4ED8]">
                  Total: {totalReviews} Ulasan
                </span>
                <span className="px-3 py-1 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] text-xs font-bold text-[#166534] flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                  Sampel Validasi: {validationSamplesCount} ulasan
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-xs font-bold text-[#D97706] flex items-center gap-1">
                  <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                  Kepuasan: {averageRating} / 3
                </span>
              </div>
            </div>
          </div>

          {/* ==================================================================== */}
          {/* TAB 1: DATA ULASAN (PRD v1.5) */}
          {/* ==================================================================== */}
          {activeTab === "ulasan" && (
            <div className="flex-1 flex flex-col min-h-0 bg-white rounded-[18px] border border-[#E2E8F0] shadow-sm overflow-hidden">
              {/* Header Box & Horizontal Filter Toolbar (Fixed, shrink-0) */}
              <div className="shrink-0 p-3.5 border-b border-[#E2E8F0] bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-display font-bold text-[#0F172A]">
                    Daftar Ulasan Pengalaman Magang (Rating Kepuasan 1–3 sebagai Proksi Sentimen)
                  </span>
                </div>

                {/* Filter Toolbar Sejajar (Horizontal Grid - Skylearn Inputs) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                  <div className="relative sm:col-span-2 lg:col-span-1">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#94A3B8]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari NIM, industri, cabang..."
                      className="w-full pl-8.5 pr-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden focus:border-[#3B82F6] focus:ring-2 focus:ring-[#DBEAFE] transition-all"
                    />
                  </div>

                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">Semua Industri ({uniqueIndustries.length})</option>
                    {uniqueIndustries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">Semua Periode</option>
                    {uniquePeriods.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedRating}
                    onChange={(e) => setSelectedRating(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">Semua Kepuasan</option>
                    <option value="3">3 - Memuaskan (Positif)</option>
                    <option value="2">2 - Cukup (Netral)</option>
                    <option value="1">1 - Kurang memuaskan (Negatif)</option>
                  </select>

                  <select
                    value={selectedValidation}
                    onChange={(e) => setSelectedValidation(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">Semua Status Validasi</option>
                    <option value="validation_only">⭐ Sampel Validasi ({validationSamplesCount})</option>
                    <option value="regular">Data Reguler</option>
                  </select>
                </div>
              </div>

              {/* THE ONLY SCROLLABLE AREA: THE TABLE BODY */}
              <div className="flex-1 overflow-y-auto overflow-x-auto min-h-0">
                <table className="w-full text-left text-xs text-[#0F172A] border-collapse">
                  <thead className="sticky top-0 bg-[#F8FAFC] text-[10px] font-display font-bold text-[#475569] uppercase tracking-wider border-b border-[#E2E8F0] z-10 shadow-2xs">
                    <tr>
                      <th className="py-2.5 px-3 w-10 text-center whitespace-nowrap">NO</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">NIM</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">INDUSTRI, CABANG & DIVISI</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">PERIODE</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">KEPUASAN (1–3)</th>
                      <th className="py-2.5 px-3 min-w-[260px]">ULASAN MAHASISWA</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">SAMPEL VALIDASI (ANOTASI)</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredReviews.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-[#94A3B8] text-xs font-body">
                          Belum ada data ulasan yang sesuai dengan filter pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredReviews.map((item, idx) => {
                        const industryTitle =
                          sanitizeCompanyName(
                            item.custom_industry_name || item.industry?.name
                          ) || "Lainnya";
                        const satRating = item.satisfaction_rating || item.rating || 3;
                        const isSample = Boolean(item.is_validation_sample || item.is_gold_labeled);

                        return (
                          <tr key={item.id} className="hover:bg-[#F8FAFC] transition-colors">
                            <td className="py-2.5 px-3 text-center text-[#94A3B8] font-mono text-xs">
                              {idx + 1}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold text-[#0F172A] whitespace-nowrap">
                              {item.nim}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-display font-bold text-[#0F172A] text-xs flex items-center gap-1.5 flex-wrap">
                                <span>{industryTitle}</span>
                                {item.custom_industry_name && (
                                  <span className="rounded-full bg-[#DBEAFE] text-[#1D4ED8] px-2 py-0.2 text-[10px] font-bold">
                                    Kustom
                                  </span>
                                )}
                              </div>
                              {item.branch && (
                                <div className="text-[11px] text-[#2563EB] font-medium mt-0.5">
                                  📍 {item.branch}
                                </div>
                              )}
                              <div className="text-[11px] text-[#475569] mt-0.5">{item.division}</div>
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap text-xs text-[#475569]">
                              {item.period}
                            </td>
                            <td className="py-2.5 px-3 text-center whitespace-nowrap">
                              {satRating === 3 ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-2.5 py-0.5 text-[11px] font-bold" title="Memuaskan (Dipetakan ke Positif saat Analisis)">
                                  <Star className="h-3 w-3 fill-[#22C55E] text-[#16A34A]" />
                                  3 - Memuaskan
                                </span>
                              ) : satRating === 2 ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] px-2.5 py-0.5 text-[11px] font-bold" title="Cukup (Dipetakan ke Netral saat Analisis)">
                                  <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                                  2 - Cukup
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA] px-2.5 py-0.5 text-[11px] font-bold" title="Kurang memuaskan (Dipetakan ke Negatif saat Analisis)">
                                  <Star className="h-3 w-3 fill-[#EF4444] text-[#DC2626]" />
                                  1 - Kurang
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3">
                              <p className="leading-relaxed text-[#0F172A] text-xs line-clamp-2 hover:line-clamp-none transition-all">
                                {item.review}
                              </p>
                              <span className="text-[10px] text-[#94A3B8] block mt-0.5">
                                {item.review.length} karakter
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-center whitespace-nowrap">
                              <div className="flex flex-col items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleToggleValidation(item.id, !isSample)}
                                  disabled={updatingId === item.id}
                                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                                    isSample
                                      ? "bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD] hover:bg-[#BFDBFE]"
                                      : "bg-[#F8FAFC] text-[#64748B] border-[#CBD5E1] hover:bg-[#E2E8F0]"
                                  }`}
                                  title="Tandai untuk sampel validasi anotasi independen 30-50 ulasan (PRD v1.5)"
                                >
                                  {isSample ? "⭐ Sampel Validasi" : "+ Sampel Validasi"}
                                </button>

                                {isSample && (
                                  <select
                                    value={item.independent_label || item.manual_label || ""}
                                    onChange={(e) =>
                                      handleSetIndependentLabel(
                                        item.id,
                                        (e.target.value as SentimentType) || null
                                      )
                                    }
                                    disabled={updatingId === item.id}
                                    className="text-[10px] py-0.5 px-1.5 border border-[#CBD5E1] rounded-[6px] bg-white text-[#0F172A] cursor-pointer"
                                    title="Label anotator independen (tanpa melihat rating kepuasan) untuk validasi Cohen's Kappa"
                                  >
                                    <option value="">-- Anotator --</option>
                                    <option value="positif">Positif</option>
                                    <option value="netral">Netral</option>
                                    <option value="negatif">Negatif</option>
                                  </select>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Bar (Fixed, shrink-0) */}
              <div className="shrink-0 p-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span>Menampilkan {filteredReviews.length} dari {totalReviews} ulasan</span>
                <span>JTI Politeknik Negeri Malang © {new Date().getFullYear()}</span>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* TAB 2: DATA MAHASISWA */}
          {/* ==================================================================== */}
          {activeTab === "mahasiswa" && (
            <div className="flex-1 flex flex-col min-h-0 bg-white rounded-[18px] border border-[#E2E8F0] shadow-sm overflow-hidden">
              {/* Header Box & Search (Fixed, shrink-0) */}
              <div className="shrink-0 p-3.5 border-b border-[#E2E8F0] bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-display font-bold text-[#0F172A]">
                    Data Mahasiswa yang Memberikan Ulasan
                  </span>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#94A3B8]" />
                  <input
                    type="text"
                    value={studentSearchQuery}
                    onChange={(e) => setStudentSearchQuery(e.target.value)}
                    placeholder="Cari berdasarkan NIM, nama industri, atau divisi..."
                    className="w-full pl-8.5 pr-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden focus:border-[#3B82F6] focus:ring-2 focus:ring-[#DBEAFE] transition-all"
                  />
                </div>
              </div>

              {/* THE ONLY SCROLLABLE AREA: THE TABLE BODY */}
              <div className="flex-1 overflow-y-auto overflow-x-auto min-h-0">
                <table className="w-full text-center text-xs text-[#0F172A] border-collapse">
                  <thead className="sticky top-0 bg-[#F8FAFC] text-[10px] font-display font-bold text-[#475569] uppercase tracking-wider border-b border-[#E2E8F0] z-10 shadow-2xs">
                    <tr>
                      <th className="py-2.5 px-3 w-12 text-center whitespace-nowrap">NO</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">NIM</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">JUMLAH ULASAN</th>
                      <th className="py-2.5 px-3 text-left whitespace-nowrap">TEMPAT MAGANG TERAKHIR</th>
                      <th className="py-2.5 px-3 text-left whitespace-nowrap">DIVISI / POSISI</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">PERIODE</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">RATING</th>
                      <th className="py-2.5 px-3 text-center whitespace-nowrap">AKSI</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-[#94A3B8] text-xs font-body">
                          Tidak ditemukan data mahasiswa yang sesuai pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((student, idx) => (
                        <tr key={student.nim} className="hover:bg-[#F8FAFC] transition-colors text-center">
                          <td className="py-2.5 px-3 text-center text-[#94A3B8] font-mono text-[11px]">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono font-bold text-[#0F172A] text-[11px] whitespace-nowrap">
                            {student.nim}
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap">
                            <span className="rounded-full bg-[#DBEAFE] text-[#1D4ED8] px-2.5 py-0.5 text-[10px] font-bold border border-[#BFDBFE]">
                              {student.reviewCount} ulasan
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-left font-display font-bold text-[#0F172A] text-[11px]">
                            {student.latestIndustry}
                          </td>
                          <td className="py-2.5 px-3 text-left text-[11px] text-[#475569]">
                            {student.latestDivision}
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap text-[11px] text-[#475569]">
                            {student.latestPeriod}
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] px-2 py-0.5 text-[10px] font-bold">
                              <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                              {student.averageRating}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedStudentForModal(student.nim)}
                              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#DBEAFE] hover:bg-[#BFDBFE] text-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer"
                            >
                              <Eye className="h-3 w-3" />
                              <span>Lihat Ulasan</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Bar (Fixed, shrink-0) */}
              <div className="shrink-0 p-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span>Total: {filteredStudents.length} Mahasiswa</span>
                <span>JTI Politeknik Negeri Malang © {new Date().getFullYear()}</span>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* TAB 3: DATA PERUSAHAAN */}
          {/* ==================================================================== */}
          {activeTab === "perusahaan" && (
            <div className="flex-1 flex flex-col min-h-0 bg-white rounded-[18px] border border-[#E2E8F0] shadow-sm overflow-hidden">
              {/* Header Box & Filter (Fixed, shrink-0) */}
              <div className="shrink-0 p-3.5 border-b border-[#E2E8F0] bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-display font-bold text-[#0F172A]">
                    Data Perusahaan & Mitra Magang
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="relative sm:col-span-2">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#94A3B8]" />
                    <input
                      type="text"
                      value={companySearchQuery}
                      onChange={(e) => setCompanySearchQuery(e.target.value)}
                      placeholder="Cari berdasarkan nama perusahaan atau divisi..."
                      className="w-full pl-8.5 pr-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden focus:border-[#3B82F6] focus:ring-2 focus:ring-[#DBEAFE] transition-all"
                    />
                  </div>

                  <select
                    value={companyTypeFilter}
                    onChange={(e) => setCompanyTypeFilter(e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] focus:bg-white focus:outline-hidden cursor-pointer"
                  >
                    <option value="all">Semua Kategori Mitra</option>
                    <option value="official">Mitra Resmi JTI Polinema</option>
                    <option value="custom">Usulan Mahasiswa / Kustom</option>
                  </select>
                </div>
              </div>

              {/* THE ONLY SCROLLABLE AREA: THE TABLE BODY */}
              <div className="flex-1 overflow-y-auto overflow-x-auto min-h-0">
                <table className="w-full text-left text-xs text-[#0F172A] border-collapse">
                  <thead className="sticky top-0 bg-[#F8FAFC] text-[10px] font-display font-bold text-[#475569] uppercase tracking-wider border-b border-[#E2E8F0] z-10 shadow-2xs">
                    <tr>
                      <th className="py-2.5 px-3.5 w-12 text-center whitespace-nowrap">NO</th>
                      <th className="py-2.5 px-3.5 text-left whitespace-nowrap">NAMA PERUSAHAAN / INSTANSI</th>
                      <th className="py-2.5 px-3.5 text-center whitespace-nowrap">KATEGORI MITRA</th>
                      <th className="py-2.5 px-3.5 text-center whitespace-nowrap">TOTAL ULASAN</th>
                      <th className="py-2.5 px-3.5 text-center whitespace-nowrap">RATING</th>
                      <th className="py-2.5 px-3.5 text-left whitespace-nowrap">DIVISI POPULER</th>
                      <th className="py-2.5 px-3.5 text-center whitespace-nowrap">PERIODE TERAKHIR</th>
                      <th className="py-2.5 px-3.5 text-center whitespace-nowrap">AKSI</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredCompanies.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-[#94A3B8] text-xs font-body">
                          Tidak ditemukan perusahaan yang sesuai filter pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredCompanies.map((company, idx) => (
                        <tr key={company.id} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="py-2.5 px-3.5 text-center text-[#94A3B8] font-mono text-[11px]">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 px-3.5 text-left font-display font-bold text-[#0F172A] text-[11px]">
                            {company.name}
                          </td>
                          <td className="py-2.5 px-3.5 text-center whitespace-nowrap">
                            {company.isOfficial ? (
                              <span className="rounded-full bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold border border-[#BBF7D0]">
                                Mitra Resmi
                              </span>
                            ) : (
                              <span className="rounded-full bg-[#F1F5F9] text-[#475569] px-2.5 py-0.5 text-[10px] font-bold border border-[#E2E8F0]">
                                Usulan Kustom
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3.5 text-center whitespace-nowrap">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                company.reviewCount > 0
                                  ? "bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE]"
                                  : "bg-[#F1F5F9] text-[#94A3B8]"
                              }`}
                            >
                              {company.reviewCount} ulasan
                            </span>
                          </td>
                          <td className="py-2.5 px-3.5 text-center whitespace-nowrap">
                            {company.reviewCount > 0 ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] px-2 py-0.5 text-[10px] font-bold">
                                <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                                {company.averageRating}
                              </span>
                            ) : (
                              <span className="text-[11px] text-[#94A3B8]">-</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3.5 text-left">
                            {company.topDivisions.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {company.topDivisions.map((d) => (
                                  <span
                                    key={d}
                                    className="rounded-[6px] bg-[#F1F5F9] text-[#475569] px-2 py-0.5 text-[10px] font-medium border border-[#E2E8F0]"
                                  >
                                    {d}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-[11px] text-[#94A3B8] italic">Belum ada</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3.5 text-center text-[11px] text-[#475569] whitespace-nowrap">
                            {company.latestPeriod}
                          </td>
                          <td className="py-2.5 px-3.5 text-center whitespace-nowrap">
                            <button
                              type="button"
                              disabled={company.reviewCount === 0}
                              onClick={() => setSelectedCompanyForModal(company.name)}
                              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#DBEAFE] hover:bg-[#BFDBFE] text-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <Eye className="h-3 w-3" />
                              <span>Lihat Ulasan</span>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer Bar (Fixed, shrink-0) */}
              <div className="shrink-0 p-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <span>Total: {filteredCompanies.length} Perusahaan</span>
                <span>JTI Politeknik Negeri Malang © {new Date().getFullYear()}</span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ======================================================================== */}
      {/* MODAL DETAIL: ULASAN MAHASISWA TERTENTU (SKLEARN MODAL PALETTE) */}
      {/* ======================================================================== */}
      {selectedStudentForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] border border-[#E2E8F0] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                    Ulasan Mahasiswa (NIM: {selectedStudentForModal})
                  </h3>
                  <p className="text-xs text-[#475569]">
                    Total {activeStudentReviews.length} ulasan yang dikirim oleh mahasiswa ini
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudentForModal(null)}
                className="p-1.5 rounded-full text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1 bg-white">
              {activeStudentReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <div>
                      <span className="font-display font-bold text-xs text-[#0F172A]">
                        {sanitizeCompanyName(
                          rev.custom_industry_name || rev.industry?.name
                        ) || "Lainnya"}
                      </span>
                      <span className="text-[11px] text-[#475569] block">{rev.division}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#475569] bg-white border border-[#E2E8F0] rounded-full px-2 py-0.5">
                        {rev.period}
                      </span>
                      {(() => {
                        const sat = rev.satisfaction_rating || rev.rating || 3;
                        const label = sat === 3 ? "Memuaskan" : sat === 2 ? "Cukup" : "Kurang";
                        return (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] px-2 py-0.5 text-xs font-bold" title={`Rating kepuasan ${sat} dari 3`}>
                            <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                            {sat} / 3 ({label})
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  <p className="text-xs text-[#0F172A] leading-relaxed bg-white p-3 rounded-[12px] border border-[#E2E8F0]">
                    &quot;{rev.review}&quot;
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-0.5">
                    <span>{rev.review.length} karakter</span>
                    <span>
                      {new Date(rev.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStudentForModal(null)}
                className="px-5 py-2 bg-[#3B82F6] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-[12px] transition-all cursor-pointer shadow-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================== */}
      {/* MODAL DETAIL: ULASAN PERUSAHAAN TERTENTU (SKLEARN MODAL PALETTE) */}
      {/* ======================================================================== */}
      {selectedCompanyForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[24px] border border-[#E2E8F0] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                    Ulasan: {selectedCompanyForModal}
                  </h3>
                  <p className="text-xs text-[#475569]">
                    Total {activeCompanyReviews.length} ulasan dari mahasiswa
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCompanyForModal(null)}
                className="p-1.5 rounded-full text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1 bg-white">
              {activeCompanyReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between flex-wrap gap-1">
                    <div>
                      <span className="font-mono font-bold text-xs text-[#0F172A]">
                        NIM: {rev.nim}
                      </span>
                      <span className="text-[11px] text-[#475569] block">{rev.division}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#475569] bg-white border border-[#E2E8F0] rounded-full px-2 py-0.5">
                        {rev.period}
                      </span>
                      {(() => {
                        const sat = rev.satisfaction_rating || rev.rating || 3;
                        const label = sat === 3 ? "Memuaskan" : sat === 2 ? "Cukup" : "Kurang";
                        return (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] px-2 py-0.5 text-xs font-bold" title={`Rating kepuasan ${sat} dari 3`}>
                            <Star className="h-3 w-3 fill-[#FBBF24] text-[#D97706]" />
                            {sat} / 3 ({label})
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  <p className="text-xs text-[#0F172A] leading-relaxed bg-white p-3 rounded-[12px] border border-[#E2E8F0]">
                    &quot;{rev.review}&quot;
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-0.5">
                    <span>{rev.review.length} karakter</span>
                    <span>
                      {new Date(rev.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 border-t border-[#E2E8F0] bg-[#F8FAFC] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCompanyForModal(null)}
                className="px-5 py-2 bg-[#3B82F6] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-[12px] transition-all cursor-pointer shadow-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
