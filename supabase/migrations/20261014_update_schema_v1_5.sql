-- ==============================================================================
-- SISTEM PENGUMPULAN ULASAN MAGANG MAHASISWA JTI POLINEMA
-- Migrasi Skema Database: Update Skema Sesuai PRD v1.5
-- ==============================================================================

-- 1. Tambah kolom 'branch' (Lokasi / Cabang Perusahaan - Opsional, PRD v1.5 Seksi 8 & 14)
ALTER TABLE internship_reviews 
ADD COLUMN IF NOT EXISTS branch VARCHAR(150) NULL;

-- 2. Tambah kolom 'satisfaction_rating' (1-3: Kurang memuaskan, Cukup, Memuaskan, PRD v1.5 Seksi 9 & 14)
ALTER TABLE internship_reviews 
ADD COLUMN IF NOT EXISTS satisfaction_rating SMALLINT NULL CHECK (satisfaction_rating BETWEEN 1 AND 3);

-- Salin rating yang sudah ada ke satisfaction_rating (jika rating lama bernilai 1-3)
UPDATE internship_reviews 
SET satisfaction_rating = LEAST(GREATEST(rating, 1), 3) 
WHERE satisfaction_rating IS NULL AND rating IS NOT NULL;

-- Perbarui constraint pada kolom rating agar kompatibel dengan skala 1-3
ALTER TABLE internship_reviews DROP CONSTRAINT IF EXISTS internship_reviews_rating_check;
ALTER TABLE internship_reviews ADD CONSTRAINT internship_reviews_rating_check CHECK (rating BETWEEN 1 AND 3);

-- 3. Tambah kolom 'is_validation_sample' (Penanda sampel validasi anotasi independen 30-50 ulasan, PRD v1.5 Seksi 14 & 17.2)
ALTER TABLE internship_reviews 
ADD COLUMN IF NOT EXISTS is_validation_sample BOOLEAN NOT NULL DEFAULT FALSE;

-- Salin status is_gold_labeled lama jika ada
UPDATE internship_reviews 
SET is_validation_sample = is_gold_labeled 
WHERE is_gold_labeled IS NOT NULL AND is_validation_sample = FALSE;

-- 4. Tambah kolom 'independent_label' (Label anotator independen: positif, netral, negatif, PRD v1.5 Seksi 14 & 17.2)
ALTER TABLE internship_reviews 
ADD COLUMN IF NOT EXISTS independent_label VARCHAR(10) NULL CHECK (independent_label IN ('positif', 'netral', 'negatif'));

-- Salin manual_label lama jika ada
UPDATE internship_reviews 
SET independent_label = manual_label 
WHERE manual_label IS NOT NULL AND independent_label IS NULL;

-- 5. Tambah indeks untuk query performa PRD v1.5
CREATE INDEX IF NOT EXISTS idx_reviews_satisfaction_rating ON internship_reviews(satisfaction_rating);
CREATE INDEX IF NOT EXISTS idx_reviews_is_validation_sample ON internship_reviews(is_validation_sample);
CREATE INDEX IF NOT EXISTS idx_reviews_branch ON internship_reviews(branch);
