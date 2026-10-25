import { z } from "zod";

export const reviewFormSchema = z.object({
  nim: z
    .string()
    .trim()
    .min(8, "NIM minimal terdiri dari 8 digit angka")
    .max(15, "NIM maksimal terdiri dari 15 digit angka")
    .regex(/^\d+$/, "NIM hanya boleh berisi angka tanpa spasi atau huruf"),

  industry_id: z
    .string()
    .min(1, "Silakan pilih industri tempat magang"),

  custom_industry_name: z
    .string()
    .trim()
    .max(150, "Nama industri maksimal 150 karakter")
    .optional(),

  branch: z
    .string()
    .trim()
    .max(150, "Nama lokasi/cabang maksimal 150 karakter")
    .optional()
    .or(z.literal("")),

  period: z
    .string()
    .min(1, "Silakan pilih periode magang"),

  division: z
    .string()
    .trim()
    .min(2, "Silakan isi atau pilih bidang/divisi magang")
    .max(100, "Bidang/divisi maksimal 100 karakter"),

  rating: z
    .coerce
    .number()
    .int()
    .min(1, "Rating kepuasan minimal bernilai 1 (Kurang memuaskan)")
    .max(3, "Rating kepuasan maksimal bernilai 3 (Memuaskan)"),

  satisfaction_rating: z
    .coerce
    .number()
    .int()
    .min(1, "Rating kepuasan minimal bernilai 1 (Kurang memuaskan)")
    .max(3, "Rating kepuasan maksimal bernilai 3 (Memuaskan)")
    .optional(),

  review: z
    .string()
    .trim()
    .min(50, "Ulasan terlalu pendek. Tuliskan minimal 50 karakter agar data dapat dianalisis untuk penelitian.")
    .max(2500, "Ulasan maksimal 2500 karakter"),

  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Anda wajib mencentang pernyataan kejujuran pengalaman magang sebelum mengirim ulasan",
    }),

  turnstileToken: z
    .string()
    .optional(),
}).refine(
  (data) => {
    // Jika industri yang dipilih memiliki id "custom" atau penampung "Lainnya",
    // maka custom_industry_name wajib diisi minimal 2 karakter
    if (data.industry_id === "custom" || data.industry_id === "other") {
      return !!data.custom_industry_name && data.custom_industry_name.trim().length >= 2;
    }
    return true;
  },
  {
    message: "Silakan masukkan nama industri tempat magang Anda",
    path: ["custom_industry_name"],
  }
);

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;
