import { Industry, InternshipReview, SentimentType } from "@/types/database";
import { createServerSupabaseClient } from "./supabase/server";

import rawIndustries from "./data/industries-seed.json";

// ==============================================================================
// SEED MASTER DATA INDUSTRI MITRA MAGANG JTI POLINEMA (927 Mitra Bersih)
// (Termasuk 111 Mitra Aktif Terverifikasi dari Rekap Validasi Semester 7 2026/2027)
// ==============================================================================
export const DEFAULT_INDUSTRIES: Industry[] = rawIndustries as Industry[];

export const PERIOD_OPTIONS = [
  "Januari - Juni 2025",
  "Juli - Desember 2025",
  "Januari - Juni 2026",
  "Juli - Desember 2026"
];

export const DIVISION_OPTIONS = [
  "Software Development (Frontend / Backend / Fullstack)",
  "Mobile App Development (Android / iOS / Flutter)",
  "Data Science, AI & Machine Learning",
  "Data Engineer & Database Administrator",
  "Network, System Administrator & DevOps",
  "Cyber Security & IT Audit",
  "IT Support & Technical Infrastructure",
  "UI/UX Design & Product Management",
  "Quality Assurance & Software Tester",
  "IT Administration & Digital Media",
  "Lainnya"
];

// In-Memory Storage Fallback (Jika Supabase belum disetup atau kosong)
// Dikosongkan agar web bersih dan siap menerima data riil dari mahasiswa
const inMemoryReviews: InternshipReview[] = [];

// Helper untuk mengambil client Supabase jika tersedia
async function getSupabase() {
  try {
    return await createServerSupabaseClient();
  } catch {
    return null;
  }
}

// 1. Ambil Semua Daftar Industri
export async function getIndustries(): Promise<Industry[]> {
  const supabase = await getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("industries")
      .select("*")
      .order("name", { ascending: true });
    
    if (!error && data && data.length > 0) {
      return data as Industry[];
    }
  }
  return DEFAULT_INDUSTRIES;
}

// 2. Cek Duplikasi Kombinasi (NIM + Industri + Periode) Sesuai PRD Seksi 11 & 12
export async function isDuplicateReview(
  nim: string,
  industryId: string,
  period: string
): Promise<boolean> {
  const supabase = await getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("internship_reviews")
      .select("id")
      .eq("nim", nim)
      .eq("industry_id", industryId)
      .eq("period", period)
      .maybeSingle();

    if (!error && data) {
      return true;
    }
    return false;
  }

  // Fallback in-memory check
  return inMemoryReviews.some(
    (r) => r.nim === nim && r.industry_id === industryId && r.period === period
  );
}

// 3. Simpan Ulasan Baru (PRD v1.5)
export async function createReview(reviewData: {
  nim: string;
  industry_id: string;
  branch?: string | null;
  custom_industry_name?: string | null;
  period: string;
  division: string;
  satisfaction_rating?: number;
  rating: number;
  review: string;
}): Promise<{ id: string }> {
  const supabase = await getSupabase();
  const satisfactionVal = reviewData.satisfaction_rating || reviewData.rating;
  
  if (supabase) {
    // Coba simpan dengan skema PRD v1.5
    const insertPayload: Record<string, unknown> = {
      nim: reviewData.nim,
      industry_id: reviewData.industry_id,
      branch: reviewData.branch || null,
      custom_industry_name: reviewData.custom_industry_name || null,
      period: reviewData.period,
      division: reviewData.division,
      rating: satisfactionVal,
      review: reviewData.review,
      is_validation_sample: false,
      independent_label: null,
      is_gold_labeled: false,
      manual_label: null,
    };

    // Sertakan satisfaction_rating jika kolom tersedia di database
    try {
      insertPayload.satisfaction_rating = satisfactionVal;
    } catch {
      // ignore
    }

    const insertRes = await supabase
      .from("internship_reviews")
      .insert(insertPayload);

    if (insertRes.error) {
      // Fallback jika database belum dimigrasi (misal kolom satisfaction_rating/branch belum ada di skema lama)
      const fallbackPayload = {
        nim: reviewData.nim,
        industry_id: reviewData.industry_id,
        custom_industry_name: reviewData.custom_industry_name || null,
        period: reviewData.period,
        division: reviewData.division,
        rating: satisfactionVal,
        review: reviewData.review,
        is_gold_labeled: false,
        manual_label: null,
      };
      const retry = await supabase
        .from("internship_reviews")
        .insert(fallbackPayload);

      if (retry.error) {
        throw new Error(retry.error.message);
      }
    }
    return { id: "review-submitted" };
  }

  // Fallback in-memory insert
  const newId = "uuid-" + Math.random().toString(36).substring(2, 9);
  const newReview: InternshipReview = {
    id: newId,
    nim: reviewData.nim,
    industry_id: reviewData.industry_id,
    branch: reviewData.branch || null,
    custom_industry_name: reviewData.custom_industry_name || null,
    period: reviewData.period,
    division: reviewData.division,
    satisfaction_rating: satisfactionVal,
    rating: satisfactionVal,
    review: reviewData.review,
    is_validation_sample: false,
    independent_label: null,
    is_gold_labeled: false,
    manual_label: null,
    created_at: new Date().toISOString()
  };
  inMemoryReviews.unshift(newReview);
  return { id: newId };
}

// 4. Ambil Seluruh Data Ulasan untuk Admin
export async function getAllReviews(): Promise<InternshipReview[]> {
  const industries = await getIndustries();
  const industryMap = new Map(industries.map((i) => [i.id, i]));

  const supabase = await getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("internship_reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return data.map((r: Record<string, unknown>) => {
        const satRating = Number(r.satisfaction_rating || r.rating || 3);
        const isValidation = Boolean(r.is_validation_sample ?? r.is_gold_labeled ?? false);
        const indepLabel = (r.independent_label || r.manual_label || null) as SentimentType | null;

        return {
          ...r,
          satisfaction_rating: satRating,
          rating: satRating,
          is_validation_sample: isValidation,
          is_gold_labeled: isValidation,
          independent_label: indepLabel,
          manual_label: indepLabel,
          branch: (r.branch as string) || null,
          industry: industryMap.get(r.industry_id as string)
        } as InternshipReview;
      });
    }
  }

  // Fallback in-memory
  return inMemoryReviews.map((r) => ({
    ...r,
    industry: industryMap.get(r.industry_id)
  }));
}

// 5. Update Label Sampel Validasi Independen (PRD v1.5 Seksi 14, 15 & 17.2)
export async function updateValidationSample(
  reviewId: string,
  isValidation: boolean,
  independentLabel: SentimentType | null
): Promise<boolean> {
  const supabase = await getSupabase();
  if (supabase) {
    const updatePayload: Record<string, unknown> = {
      is_validation_sample: isValidation,
      independent_label: isValidation ? independentLabel : null,
      is_gold_labeled: isValidation,
      manual_label: isValidation ? independentLabel : null,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("internship_reviews")
      .update(updatePayload)
      .eq("id", reviewId);

    if (error) {
      // Coba fallback ke kolom lama jika skema belum migrate
      const { error: fallbackError } = await supabase
        .from("internship_reviews")
        .update({
          is_gold_labeled: isValidation,
          manual_label: isValidation ? independentLabel : null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", reviewId);

      return !fallbackError;
    }

    return true;
  }

  // Fallback in-memory
  const review = inMemoryReviews.find((r) => r.id === reviewId);
  if (review) {
    review.is_validation_sample = isValidation;
    review.independent_label = isValidation ? independentLabel : null;
    review.is_gold_labeled = isValidation;
    review.manual_label = isValidation ? independentLabel : null;
    return true;
  }
  return false;
}

// Alias untuk kompatibilitas
export const updateGoldLabel = updateValidationSample;
