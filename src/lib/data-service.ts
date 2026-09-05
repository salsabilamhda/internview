import { Industry, InternshipReview, SentimentType } from "@/types/database";
import { createServerSupabaseClient } from "./supabase/server";

// ==============================================================================
// SEED MASTER DATA INDUSTRI MITRA MAGANG JTI POLINEMA
// ==============================================================================
export const DEFAULT_INDUSTRIES: Industry[] = [
  { id: "00000000-0000-0000-0000-000000000001", name: "Lainnya / Perlu Kurasi" },
  { id: "11111111-1111-1111-1111-111111111111", name: "PT Telkom Indonesia (Persero) Tbk" },
  { id: "22222222-2222-2222-2222-222222222222", name: "PT Bank Central Asia Tbk (BCA)" },
  { id: "33333333-3333-3333-3333-333333333333", name: "PT Bank Rakyat Indonesia (Persero) Tbk (BRI)" },
  { id: "44444444-4444-4444-4444-444444444444", name: "PT Bank Mandiri (Persero) Tbk" },
  { id: "55555555-5555-5555-5555-555555555555", name: "PT Shopee International Indonesia" },
  { id: "66666666-6666-6666-6666-666666666666", name: "PT GoTo Gojek Tokopedia Tbk" },
  { id: "77777777-7777-7777-7777-777777777777", name: "PT Petrokimia Gresik" },
  { id: "88888888-8888-8888-8888-888888888888", name: "PT Semen Indonesia (Persero) Tbk (SIG)" },
  { id: "99999999-9999-9999-9999-999999999999", name: "PT PLN (Persero)" },
  { id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", name: "PT Kereta Api Indonesia (Persero)" },
  { id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", name: "Dinas Komunikasi dan Informatika (Diskominfo)" },
  { id: "cccccccc-cccc-cccc-cccc-cccccccccccc", name: "PT Astra International Tbk" },
  { id: "dddddddd-dddd-dddd-dddd-dddddddddddd", name: "DOT Indonesia (PT Digdaya Olah Teknologi)" },
  { id: "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee", name: "Suitmedia Digital Agency" },
  { id: "ffffffff-ffff-ffff-ffff-ffffffffffff", name: "PT Javan Cipta Solusi" },
  { id: "10101010-1010-1010-1010-101010101010", name: "PT Solusi 247" },
  { id: "20202020-2020-2020-2020-202020202020", name: "Badan Pusat Statistik (BPS)" }
];

export const PERIOD_OPTIONS = [
  "Ganjil 2024/2025",
  "Genap 2024/2025",
  "Ganjil 2025/2026",
  "Genap 2025/2026",
  "Ganjil 2026/2027",
  "Genap 2026/2027"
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

// In-Memory Storage Fallback (Jika Supabase belum disetup oleh pengguna)
// Menyimpan ulasan contoh agar admin panel langsung terisi untuk demo dan uji coba
const inMemoryReviews: InternshipReview[] = [
  {
    id: "uuid-rev-01",
    nim: "2141720001",
    industry_id: "11111111-1111-1111-1111-111111111111",
    period: "Ganjil 2025/2026",
    division: "Software Development (Frontend / Backend / Fullstack)",
    rating: 5,
    review: "Pengalaman magang di Telkom sangat memuaskan. Mentor sangat membimbing dalam pengerjaan proyek enterprise berbasis microservices. Kultur kerja kolaboratif dan fasilitas kantor sangat memadai.",
    is_gold_labeled: true,
    manual_label: "positif",
    created_at: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: "uuid-rev-02",
    nim: "2141720002",
    industry_id: "22222222-2222-2222-2222-222222222222",
    period: "Ganjil 2025/2026",
    division: "Mobile App Development (Android / iOS / Flutter)",
    rating: 4,
    review: "Lingkungan kerja di BCA sangat profesional. Banyak belajar mengenai best practice clean architecture dan security perbankan. Beban kerja cukup tinggi namun sebanding dengan ilmu yang didapat.",
    is_gold_labeled: true,
    manual_label: "positif",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: "uuid-rev-03",
    nim: "2141720003",
    industry_id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    period: "Ganjil 2025/2026",
    division: "IT Support & Technical Infrastructure",
    rating: 3,
    review: "Tugas yang diberikan lebih banyak bersifat administratif dan input data secara manual. Kurang mendapat tantangan teknis dalam pengembangan software, namun rekan kerja dan pegawai ramah.",
    is_gold_labeled: true,
    manual_label: "netral",
    created_at: new Date(Date.now() - 86400000 * 1).toISOString()
  },
  {
    id: "uuid-rev-04",
    nim: "2141720004",
    industry_id: "00000000-0000-0000-0000-000000000001",
    custom_industry_name: "Startup Fintech Nusantara",
    period: "Genap 2024/2025",
    division: "Software Development (Frontend / Backend / Fullstack)",
    rating: 2,
    review: "Kurang ada arahan yang jelas dari pembimbing magang. Sering kali instruksi tugas berubah-ubah dan tidak ada dokumentasi teknis sistem yang memadai sehingga proses adaptasi cukup sulit.",
    is_gold_labeled: true,
    manual_label: "negatif",
    created_at: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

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

// 2. Cek Duplikasi Kombinasi (NIM + Industri + Periode)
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

// 3. Simpan Ulasan Baru
export async function createReview(reviewData: {
  nim: string;
  industry_id: string;
  custom_industry_name?: string | null;
  period: string;
  division: string;
  rating: number;
  review: string;
}): Promise<{ id: string }> {
  const supabase = await getSupabase();
  
  if (supabase) {
    const { data, error } = await supabase
      .from("internship_reviews")
      .insert({
        nim: reviewData.nim,
        industry_id: reviewData.industry_id,
        custom_industry_name: reviewData.custom_industry_name || null,
        period: reviewData.period,
        division: reviewData.division,
        rating: reviewData.rating,
        review: reviewData.review,
        is_gold_labeled: false,
        manual_label: null,
      })
      .select("id")
      .single();

    if (error) {
      throw new Error(error.message);
    }
    return { id: data.id };
  }

  // Fallback in-memory insert
  const newId = "uuid-" + Math.random().toString(36).substring(2, 9);
  const newReview: InternshipReview = {
    id: newId,
    nim: reviewData.nim,
    industry_id: reviewData.industry_id,
    custom_industry_name: reviewData.custom_industry_name || null,
    period: reviewData.period,
    division: reviewData.division,
    rating: reviewData.rating,
    review: reviewData.review,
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
      return data.map((r) => ({
        ...r,
        industry: industryMap.get(r.industry_id)
      })) as InternshipReview[];
    }
  }

  // Fallback in-memory
  return inMemoryReviews.map((r) => ({
    ...r,
    industry: industryMap.get(r.industry_id)
  }));
}

// 5. Update Label Gold Test Set (Untuk Penelitian)
export async function updateGoldLabel(
  reviewId: string,
  isGold: boolean,
  manualLabel: SentimentType | null
): Promise<boolean> {
  const supabase = await getSupabase();
  if (supabase) {
    const { error } = await supabase
      .from("internship_reviews")
      .update({
        is_gold_labeled: isGold,
        manual_label: isGold ? manualLabel : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", reviewId);

    return !error;
  }

  // Fallback in-memory
  const review = inMemoryReviews.find((r) => r.id === reviewId);
  if (review) {
    review.is_gold_labeled = isGold;
    review.manual_label = isGold ? manualLabel : null;
    return true;
  }
  return false;
}
