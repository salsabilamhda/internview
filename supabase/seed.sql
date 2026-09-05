-- ==============================================================================
-- SISTEM PENGUMPULAN ULASAN MAGANG MAHASISWA JTI POLINEMA
-- Seed Data Awal Industri Mitra Magang
-- ==============================================================================

-- Placeholder khusus untuk ulasan yang memilih opsi "Lainnya"
INSERT INTO industries (name) VALUES 
('Lainnya / Perlu Kurasi')
ON CONFLICT (name) DO NOTHING;

-- Daftar Industri Mitra Magang Populer Mahasiswa JTI Polinema
INSERT INTO industries (name) VALUES 
('PT Telkom Indonesia (Persero) Tbk'),
('PT Bank Central Asia Tbk (BCA)'),
('PT Bank Rakyat Indonesia (Persero) Tbk (BRI)'),
('PT Bank Mandiri (Persero) Tbk'),
('PT Shopee International Indonesia'),
('PT GoTo Gojek Tokopedia Tbk'),
('PT Petrokimia Gresik'),
('PT Semen Indonesia (Persero) Tbk (SIG)'),
('PT PLN (Persero)'),
('PT Kereta Api Indonesia (Persero)'),
('PT Astra International Tbk'),
('Dinas Komunikasi dan Informatika (Diskominfo)'),
('PT Indosat Ooredoo Hutchison Tbk'),
('PT XL Axiata Tbk'),
('PT Bukalapak.com Tbk'),
('PT Traveloka Indonesia'),
('PT Pegadaian'),
('Badan Pusat Statistik (BPS)'),
('Pemerintah Kota / Kabupaten (Instansi Pemda)'),
('PT Integra Teknologi Solusi'),
('DOT Indonesia (PT Digdaya Olah Teknologi)'),
('Suitmedia Digital Agency'),
('PT Javan Cipta Solusi'),
('PT Solusi 247'),
('PT Gameloft Indonesia')
ON CONFLICT (name) DO NOTHING;
