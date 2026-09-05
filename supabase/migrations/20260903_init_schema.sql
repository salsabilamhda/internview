-- ==============================================================================
-- SISTEM PENGUMPULAN ULASAN MAGANG MAHASISWA JTI POLINEMA
-- Migrasi Skema Database: PostgreSQL / Supabase
-- Sesuai: PRD v1.6 & Dokumen Rancangan Teknis v1.3
-- ==============================================================================

-- 1. Ekstensi UUID
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Tabel Master: industries
CREATE TABLE IF NOT EXISTS industries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Tabel Utama: internship_reviews
CREATE TABLE IF NOT EXISTS internship_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nim VARCHAR(15) NOT NULL,
    industry_id UUID NOT NULL REFERENCES industries(id) ON DELETE RESTRICT,
    custom_industry_name VARCHAR(150) NULL, -- Diisi jika mahasiswa memilih opsi 'Lainnya'
    period VARCHAR(30) NOT NULL,
    division VARCHAR(100) NOT NULL,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review TEXT NOT NULL,
    is_gold_labeled BOOLEAN NOT NULL DEFAULT FALSE,
    manual_label VARCHAR(10) NULL CHECK (manual_label IN ('positif', 'netral', 'negatif')),
    predicted_sentiment VARCHAR(10) NULL CHECK (predicted_sentiment IN ('positif', 'netral', 'negatif')),
    predicted_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_review UNIQUE (nim, industry_id, period)
);

-- 4. Indeks untuk Performa Query
CREATE INDEX IF NOT EXISTS idx_reviews_industry_id ON internship_reviews(industry_id);
CREATE INDEX IF NOT EXISTS idx_reviews_period ON internship_reviews(period);
CREATE INDEX IF NOT EXISTS idx_reviews_rating ON internship_reviews(rating);
CREATE INDEX IF NOT EXISTS idx_reviews_is_gold ON internship_reviews(is_gold_labeled);

-- 5. Row Level Security (RLS)
-- Aktifkan RLS pada kedua tabel
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE internship_reviews ENABLE ROW LEVEL SECURITY;

-- Kebijakan RLS: industries
-- Publik dan Admin boleh membaca daftar industri untuk dropdown
DROP POLICY IF EXISTS "Public read industries" ON industries;
CREATE POLICY "Public read industries" ON industries
    FOR SELECT TO anon, authenticated USING (true);

-- Hanya Admin yang boleh insert/update daftar industri master
DROP POLICY IF EXISTS "Admin manage industries" ON industries;
CREATE POLICY "Admin manage industries" ON industries
    FOR ALL TO authenticated USING (true);

-- Kebijakan RLS: internship_reviews
-- Proteksi Privasi Ketat: Publik (anon) DILARANG membaca data ulasan mentah dan NIM
DROP POLICY IF EXISTS "Admin select reviews" ON internship_reviews;
CREATE POLICY "Admin select reviews" ON internship_reviews
    FOR SELECT TO authenticated USING (true);

-- Publik (anon) dan Admin diizinkan mengirim ulasan baru melalui form
DROP POLICY IF EXISTS "Public insert reviews" ON internship_reviews;
CREATE POLICY "Public insert reviews" ON internship_reviews
    FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Hanya Admin yang diizinkan memperbarui label ulasan (misal Gold Test Set / Kurasi)
DROP POLICY IF EXISTS "Admin update reviews" ON internship_reviews;
CREATE POLICY "Admin update reviews" ON internship_reviews
    FOR UPDATE TO authenticated USING (true);
