// ==============================================================================
// TIPE DATA ENTITAS SISTEM PENGUMPULAN ULASAN MAGANG JTI POLINEMA (PRD v1.5)
// ==============================================================================

export type SentimentType = 'positif' | 'netral' | 'negatif';

export interface Industry {
  id: string;
  name: string;
  is_recent?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface InternshipReview {
  id: string;
  nim: string;
  industry_id: string;
  branch?: string | null; // Lokasi / Cabang perusahaan (opsional, PRD v1.5 Seksi 8 & 14)
  custom_industry_name?: string | null;
  period: string;
  division: string;
  satisfaction_rating: number; // 1 = Kurang memuaskan, 2 = Cukup / biasa saja, 3 = Memuaskan
  rating?: number; // Alias kompatibilitas
  review: string;
  is_validation_sample: boolean; // Penanda sampel validasi anotasi independen (PRD v1.5 Seksi 14 & 17.2)
  independent_label?: SentimentType | null; // Label anotator independen: positif/netral/negatif
  is_gold_labeled?: boolean; // Alias kompatibilitas
  manual_label?: SentimentType | null; // Alias kompatibilitas
  predicted_sentiment?: SentimentType | null;
  predicted_at?: string | null;
  created_at: string;
  updated_at?: string;
  
  // Relasi join opsional
  industry?: Industry;
}

export interface ReviewSubmitPayload {
  nim: string;
  industry_id: string;
  branch?: string;
  custom_industry_name?: string;
  period: string;
  division: string;
  satisfaction_rating: number; // 1-3
  rating?: number; // Alias
  review: string;
  consent: boolean;
  turnstileToken?: string;
}

export interface ActionResult<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

