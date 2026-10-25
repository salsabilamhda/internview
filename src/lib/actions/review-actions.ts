"use server";

import { ActionResult, SentimentType } from "@/types/database";
import { reviewFormSchema } from "../validations/review";
import {
  createReview,
  isDuplicateReview,
  updateValidationSample,
  getAllReviews,
} from "../data-service";

// ==============================================================================
// SERVER ACTION: Submit Review Ulasan Magang Mahasiswa (PRD v1.5)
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
      branch,
      custom_industry_name,
      period,
      division,
      rating,
      satisfaction_rating,
      review,
      turnstileToken,
    } = validationResult.data;

    const finalSatisfactionRating = satisfaction_rating || rating;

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
    // Sesuai PRD v1.5 Seksi 11 & 12
    const isDuplicate = await isDuplicateReview(nim, industry_id, period);

    if (isDuplicate) {
      return {
        success: false,
        message:
          "Pengalaman untuk industri dan periode tersebut sudah pernah kamu kirimkan. Jika kamu memiliki pengalaman di industri atau periode lain, kamu tetap dapat mengisinya.",
      };
    }

    // 4. Simpan ke Database (PRD v1.5)
    const result = await createReview({
      nim,
      industry_id,
      branch: branch ? branch.trim() : null,
      custom_industry_name: custom_industry_name ? custom_industry_name.trim() : null,
      period,
      division,
      satisfaction_rating: finalSatisfactionRating,
      rating: finalSatisfactionRating,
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
// SERVER ACTION: Update Sampel Validasi Independen (PRD v1.5 Seksi 14, 15 & 17.2)
// ==============================================================================
export async function updateValidationSampleAction(
  reviewId: string,
  isValidation: boolean,
  independentLabel: SentimentType | null
): Promise<ActionResult> {
  try {
    const success = await updateValidationSample(reviewId, isValidation, independentLabel);
    if (!success) {
      return { success: false, message: "Gagal memperbarui status sampel validasi." };
    }
    return { success: true, message: "Status sampel validasi penelitian berhasil diperbarui." };
  } catch (error) {
    console.error("Error updateValidationSampleAction:", error);
    return { success: false, message: "Terjadi kesalahan internal server." };
  }
}

// Alias untuk kompatibilitas
export const updateGoldLabelAction = updateValidationSampleAction;

// ==============================================================================
// SERVER ACTION: Export Data CSV Ulasan Magang Sesuai PRD v1.5 Seksi 14, 15 & 20
// ==============================================================================
export async function exportReviewsCsvAction(): Promise<ActionResult<{ csvString: string; filename: string }>> {
  try {
    const reviews = await getAllReviews();

    // Pemetaan label tampilan rating kepuasan (PRD v1.5 Seksi 9)
    const satisfactionLabelMap: Record<number, string> = {
      1: "Kurang memuaskan",
      2: "Cukup",
      3: "Memuaskan",
    };

    // Kolom CSV sesuai PRD v1.5 Seksi 14, 15 & 20
    const headers = [
      "id",
      "nim",
      "nama_industri",
      "cabang",
      "industri_kustom",
      "periode",
      "divisi",
      "satisfaction_rating",
      "label_kepuasan",
      "teks_ulasan",
      "is_validation_sample",
      "independent_label",
      "predicted_sentiment",
      "created_at",
    ];

    const escapeCsv = (str: string | number | boolean | null | undefined) => {
      if (str === null || str === undefined) return '""';
      const clean = String(str).replace(/"/g, '""');
      return `"${clean}"`;
    };

    const rows = reviews.map((r) => {
      const satRating = r.satisfaction_rating || r.rating || 3;
      const isValidation = r.is_validation_sample ?? r.is_gold_labeled ?? false;
      const indepLabel = r.independent_label || r.manual_label || "";

      return [
        escapeCsv(r.id),
        escapeCsv(r.nim),
        escapeCsv(
          (r.custom_industry_name || r.industry?.name || "Lainnya")
            .replace(/\s*\/\s*Perlu Kurasi/gi, "")
            .trim()
        ),
        escapeCsv(r.branch || ""),
        escapeCsv(r.custom_industry_name || ""),
        escapeCsv(r.period),
        escapeCsv(r.division),
        satRating,
        escapeCsv(satisfactionLabelMap[satRating] || ""),
        escapeCsv(r.review),
        isValidation ? 1 : 0,
        escapeCsv(indepLabel),
        escapeCsv(r.predicted_sentiment || ""),
        escapeCsv(r.created_at),
      ];
    });

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const filename = `dataset_ulasan_magang_jti_v1.5_${new Date().toISOString().split("T")[0]}.csv`;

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
