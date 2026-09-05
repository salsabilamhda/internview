"use server";

import { ActionResult, SentimentType } from "@/types/database";
import { reviewFormSchema } from "../validations/review";
import {
  createReview,
  isDuplicateReview,
  updateGoldLabel,
  getAllReviews,
} from "../data-service";

// ==============================================================================
// SERVER ACTION: Submit Review Ulasan Magang Mahasiswa
// ==============================================================================
export async function submitReviewAction(
  formData: unknown
): Promise<ActionResult<{ reviewId: string }>> {
  try {
    // 1. Validasi Schema dengan Zod
    const validationResult = reviewFormSchema.safeParse(formData);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;
      const firstErrorMessage =
        Object.values(fieldErrors)[0]?.[0] || "Data yang dikirim tidak valid.";

      return {
        success: false,
        message: firstErrorMessage,
        errors: fieldErrors,
      };
    }

    const {
      nim,
      industry_id,
      custom_industry_name,
      period,
      division,
      rating,
      review,
      turnstileToken,
    } = validationResult.data;

    // 2. Verifikasi Cloudflare Turnstile (Jika Environment Key Tersedia)
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret && turnstileToken) {
      try {
        const verifyRes = await fetch(
          "https://challenges.cloudflare.com/turnstile/v0/siteverify",
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
              secret: turnstileSecret,
              response: turnstileToken,
            }),
          }
        );
        const verifyData = await verifyRes.json();
        if (!verifyData.success) {
          return {
            success: false,
            message: "Verifikasi anti-bot gagal. Silakan muat ulang halaman.",
          };
        }
      } catch (err) {
        console.warn("Gagal memverifikasi Turnstile:", err);
      }
    }

    // 3. Pengecekan Duplikasi Kombinasi (NIM + Industri + Periode)
    // Sesuai PRD Seksi 12
    const isDuplicate = await isDuplicateReview(nim, industry_id, period);

    if (isDuplicate) {
      return {
        success: false,
        message:
          "Pengalaman untuk industri dan periode tersebut sudah pernah kamu kirimkan. Jika kamu memiliki pengalaman di industri atau periode lain, kamu tetap dapat mengisinya.",
      };
    }

    // 4. Simpan ke Database
    const result = await createReview({
      nim,
      industry_id,
      custom_industry_name: custom_industry_name || null,
      period,
      division,
      rating,
      review,
    });

    return {
      success: true,
      message: "Ulasan pengalaman magang berhasil disimpan. Terima kasih atas kontribusimu!",
      data: { reviewId: result.id },
    };
  } catch (error) {
    console.error("Error pada submitReviewAction:", error);
    return {
      success: false,
      message: "Terjadi kendala saat menyimpan ulasan. Silakan coba beberapa saat lagi.",
    };
  }
}

// ==============================================================================
// SERVER ACTION: Update Label Gold Test Set (Untuk Keperluan Penelitian)
// ==============================================================================
export async function updateGoldLabelAction(
  reviewId: string,
  isGold: boolean,
  manualLabel: SentimentType | null
): Promise<ActionResult> {
  try {
    const success = await updateGoldLabel(reviewId, isGold, manualLabel);
    if (!success) {
      return { success: false, message: "Gagal memperbarui status ulasan." };
    }
    return { success: true, message: "Status Gold Test Set berhasil diperbarui." };
  } catch (error) {
    console.error("Error updateGoldLabelAction:", error);
    return { success: false, message: "Terjadi kesalahan internal server." };
  }
}

// ==============================================================================
// SERVER ACTION: Export Data CSV untuk Penelitian Skripsi (Google Colab)
// ==============================================================================
export async function exportReviewsCsvAction(): Promise<ActionResult<{ csvString: string; filename: string }>> {
  try {
    const reviews = await getAllReviews();

    // Kolom CSV sesuai PRD Seksi 15 & 20
    const headers = [
      "id",
      "nim",
      "nama_industri",
      "industri_kustom",
      "periode",
      "divisi",
      "rating",
      "teks_ulasan",
      "is_gold_labeled",
      "manual_label",
      "predicted_sentiment",
      "created_at",
    ];

    const escapeCsv = (str: string | number | boolean | null | undefined) => {
      if (str === null || str === undefined) return '""';
      const clean = String(str).replace(/"/g, '""');
      return `"${clean}"`;
    };

    const rows = reviews.map((r) => [
      escapeCsv(r.id),
      escapeCsv(r.nim),
      escapeCsv(r.industry?.name || "Industri Tidak Ditemukan"),
      escapeCsv(r.custom_industry_name || ""),
      escapeCsv(r.period),
      escapeCsv(r.division),
      r.rating,
      escapeCsv(r.review),
      r.is_gold_labeled ? 1 : 0,
      escapeCsv(r.manual_label || ""),
      escapeCsv(r.predicted_sentiment || ""),
      escapeCsv(r.created_at),
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const filename = `dataset_ulasan_magang_jti_${new Date().toISOString().split("T")[0]}.csv`;

    return {
      success: true,
      message: "Export data CSV berhasil dibuat.",
      data: { csvString: csvContent, filename },
    };
  } catch (error) {
    console.error("Error exportReviewsCsvAction:", error);
    return { success: false, message: "Gagal mengekspor data ke CSV." };
  }
}
