// ==============================================================================
// TIPE DATA ENTITAS SISTEM PENGUMPULAN ULASAN MAGANG JTI POLINEMA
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
  custom_industry_name?: string | null;
  period: string;
  division: string;
  rating: number; // 1-5
  review: string;
  is_gold_labeled: boolean;
  manual_label?: SentimentType | null;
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
  custom_industry_name?: string;
  period: string;
  division: string;
  rating: number;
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
