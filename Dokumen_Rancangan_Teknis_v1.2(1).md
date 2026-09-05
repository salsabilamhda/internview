# Dokumen Rancangan Teknis
## Sistem Pengumpulan Ulasan Pengalaman Magang Mahasiswa JTI Polinema

# Dokumen Rancangan Teknis
## Sistem Pengumpulan Ulasan Pengalaman Magang Mahasiswa JTI Polinema

**Versi:** 1.3
**Tanggal:** 3 September 2026
**Berpasangan dengan:** PRD v1.6
**Status:** Draft

---

## 1. Tujuan Dokumen

Dokumen ini menjabarkan **rancangan teknis implementasi** dari PRD yang sudah disusun, mencakup arsitektur sistem, struktur database aktual, rencana pengembangan per fase, dan detail integrasi model machine learning di masa mendatang.

Dokumen ini ditujukan sebagai:
- Panduan teknis saat development
- Referensi untuk bab metodologi/implementasi skripsi
- Acuan agar arsitektur tetap konsisten dari Fase 1 (MVP) sampai Fase 2 (integrasi model)

---

## 2. Gambaran Arsitektur Umum

### Fase 1 - MVP (Sekarang - Oktober 2026)

```text
┌──────────────────────────────────────────────┐
│           Mahasiswa / Admin (Browser)        │
└──────────────────────┬───────────────────────┘
                       │ HTTPS
                       ▼
┌──────────────────────────────────────────────┐
│                  VERCEL                       │
│              Next.js Application               │
│  ┌────────────────┐  ┌─────────────────────┐ │
│  │ Form Publik    │  │ Admin + Dashboard   │ │
│  │ Server Actions │  │ Supabase Auth       │ │
│  │ Zod Validation │  │ SSR Session Guard   │ │
│  └────────┬───────┘  └──────────┬──────────┘ │
└───────────┼─────────────────────┼────────────┘
            └──────────────┬───────────────────
                           ▼ (Server-to-Server / RLS)
┌──────────────────────────────────────────────┐
│                 SUPABASE                      │
│       PostgreSQL + Auth + Data API             │
│       industries + internship_reviews          │
└──────────────────────┬───────────────────────┘
                       │ Export CSV
                       ▼
             ┌────────────────────────┐
             │     Google Colab       │
             │ Python + ML Pipeline   │
             └────────────────────────┘
```

Pada fase ini tidak ada koneksi otomatis antara Next.js dan Google Colab. Data dipindahkan melalui export/import CSV.

### Fase 2 - Setelah Model Final (di luar scope MVP)

```text
Mahasiswa
   ↓ HTTPS
Vercel / Next.js
   │
   ├── simpan ulasan ───────► Supabase PostgreSQL
   │
   └── HTTP Request ────────► Python API
                                │
                                ├─ model.pkl
                                ├─ vectorizer.pkl
                                └─ prediksi sentimen
                                       │
                                       └── update ─► Supabase
```

### 2.1 Hosting dan Deployment MVP

1. **Vercel** digunakan untuk menjalankan aplikasi Next.js. Repository GitHub dapat dihubungkan ke Vercel sehingga deployment dilakukan dari source code secara otomatis (CI/CD).
2. **Supabase** digunakan untuk PostgreSQL dan autentikasi admin.
3. Domain custom bersifat opsional. URL bawaan Vercel cukup untuk development dan uji coba. Domain sendiri dapat ditambahkan ketika sistem siap dipublikasikan.

Next.js tidak perlu menjalankan database lokal saat production. Database berada di Supabase dan diakses melalui Supabase client/Data API dari server-side (Server Actions / Route Handlers) sesuai kebijakan RLS.

### 2.2 Environment Variables

Konfigurasi disimpan sebagai environment variables:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY       # server-side only, bila benar-benar diperlukan untuk operasi admin
NEXT_PUBLIC_TURNSTILE_SITE_KEY   # Cloudflare Turnstile public key
TURNSTILE_SECRET_KEY             # Server-side verification key
```

`SUPABASE_SERVICE_ROLE_KEY` dan `TURNSTILE_SECRET_KEY` tidak boleh dikirim ke browser. Operasi mutasi data ulasan dilakukan melalui Server Actions di sisi server.

### 2.3 Keamanan Akses Data & Proteksi Anonimitas

1. **Mutasi Data via Server Actions**: Seluruh pengiriman form ulasan diproses melalui **Next.js Server Actions**, bukan langsung ditembak dari browser client ke REST API Supabase menggunakan anon key. Ini mencegah manipulasi payload di sisi client.
2. **Proteksi Anti-Bot**: Mengintegrasikan **Cloudflare Turnstile** pada form pengisian untuk menangkal bot/spam tanpa membebani mahasiswa dengan captcha gambar.
3. **Row Level Security (RLS) Ketat**:
   - `internship_reviews`: Akses `SELECT` publik/anon **dinonaktifkan sepenuhnya**. Publik tidak dapat melakukan query untuk melihat NIM maupun isi ulasan mentah.
   - Hak baca ulasan mentah hanya diberikan kepada role `authenticated` (Admin melalui Supabase Auth).
4. **Persetujuan Etika Penelitian**: Form mewajibkan centang persetujuan (*Informed Consent*) bahwa ulasan merupakan pengalaman asli dan tidak melanggar NDA industri.

---

## 3. Struktur Database (Rinci)

Database menggunakan **Supabase PostgreSQL**. Primary key menggunakan UUID (`gen_random_uuid()`) dan tidak menggunakan `AUTO_INCREMENT`.

### Tabel `industries`

```sql
CREATE TABLE industries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Publik hanya boleh SELECT (membaca daftar industri untuk dropdown)
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read industries" ON industries
    FOR SELECT TO anon, authenticated USING (true);
```

### Tabel `internship_reviews`

```sql
CREATE TABLE internship_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nim VARCHAR(15) NOT NULL,
    industry_id UUID NOT NULL REFERENCES industries(id),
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

-- RLS: Proteksi Privasi & Keamanan Data
ALTER TABLE internship_reviews ENABLE ROW LEVEL SECURITY;

-- Publik (anon) TIDAK BISA SELECT data mentah/NIM
-- Hanya Admin (authenticated) yang bisa melihat dan mengekspor ulasan
CREATE POLICY "Admin select reviews" ON internship_reviews
    FOR SELECT TO authenticated USING (true);

-- Insert diizinkan untuk publik melalui form pengisian ulasan
CREATE POLICY "Public insert reviews" ON internship_reviews
    FOR INSERT TO anon, authenticated WITH CHECK (true);
```

### 3.1 Akses Database dari Next.js

Aplikasi menggunakan `@supabase/ssr` / Supabase JavaScript client:
- Pada halaman publik (form pengisian), data industri dibaca via Server Component.
- Saat submit ulasan, Server Action memvalidasi data dengan Zod dan menyimpan record ke `internship_reviews`.
- Pada halaman admin, session divalidasi dengan Supabase Auth via Next.js Middleware.

### 3.2 Duplicate Handling

Constraint `UNIQUE` pada kombinasi `nim + industry_id + period` menjadi lapisan terakhir pencegahan duplikasi di level RDBMS. Aplikasi juga melakukan pengecekan `SELECT id FROM internship_reviews WHERE nim = ? AND industry_id = ? AND period = ?` di Server Action sebelum insert agar pesan penolakan yang ditampilkan kepada mahasiswa informatif dan ramah (sesuai PRD Bagian 12).

## 4. Rencana Implementasi per Fase (Detail Teknis)

### PHASE 1 - Database
- Setup Next.js project dan hubungkan ke Supabase
- Buat SQL migration untuk `industries` dan `internship_reviews` di Supabase
- Buat helper Supabase dan query relasi `internship_reviews` dengan `industries`
- Seed data awal untuk tabel `industries` (daftar perusahaan yang sudah diketahui)

### PHASE 2 - Form
- Buat halaman landing page sesuai copy di PRD Section 7.1
- Buat form ulasan menggunakan React/Next.js
- Dropdown industri diambil dinamis dari tabel `industries`
- Tampilkan input teks nama perusahaan kustom secara kondisional jika opsi "Lainnya" dipilih (disimpan ke `custom_industry_name`)
- Sediakan indikator interaktif penghitung karakter (minimal 50 karakter)
- Sertakan checkbox persetujuan etika penelitian (*Informed Consent*)
- Integrasikan widget Cloudflare Turnstile pada form

### PHASE 3 - Submit & Validation
- **Zod Schema Validation** pada Server Actions di Next.js:
  - Validasi format NIM JTI (panjang & hanya angka)
  - Validasi keberadaan industri dan periode
  - Validasi nama industri kustom jika opsi "Lainnya" dipilih
  - Validasi teks ulasan minimal 50 karakter
  - Validasi checkbox persetujuan etika wajib `true`
  - Verifikasi token Cloudflare Turnstile ke API Cloudflare
- Validasi kombinasi unik `nim+industry_id+period` di level aplikasi sebelum insert agar pesan error ramah pengguna dapat ditampilkan

### PHASE 4 - Duplicate Checking
- Manfaatkan constraint unique di database sebagai lapisan terakhir (*safety net*)
- Validasi di level aplikasi (sebelum insert) untuk UX yang lebih baik: cek dulu apakah kombinasi sudah ada, jika ada tampilkan pesan ramah sesuai PRD Section 12, lalu arahkan kembali ke form jika mahasiswa ingin mengisi pengalaman lain

### PHASE 5 - Admin + Export
- Buat halaman admin internal pada Next.js dan gunakan Supabase Auth untuk login admin
- Fitur tabel list ulasan dengan filter (industri, periode, rating) dan tombol export CSV
- **Fitur Kurasi Industri**: admin dapat meninjau `custom_industry_name` dari ulasan beropsi "Lainnya", menstandardisasi namanya, dan memetakan ulasan tersebut ke tabel master `industries` sebelum ekspor dataset
- **Tambahan untuk kebutuhan penelitian**: tambahkan filter/toggle untuk menandai baris data sebagai `is_gold_labeled = true` dan input `manual_label` langsung dari admin panel (opsional, bisa juga tetap lewat spreadsheet terpisah sesuai PRD Section 19)

### Aturan Ranking Dashboard

Aturan ranking mengikuti PRD v1.6:

1. Hitung jumlah ulasan untuk setiap industri.
2. Hanya industri dengan **minimal 5 ulasan** yang masuk ranking utama.
3. Hitung persentase sentimen positif untuk setiap industri yang memenuhi ambang.
4. Urutkan ranking berdasarkan persentase sentimen positif dari terbesar ke terkecil.
5. Tampilkan jumlah ulasan bersama persentase sentimen.
6. Industri dengan kurang dari 5 ulasan tidak masuk ranking utama, tetapi tetap dapat ditampilkan pada bagian **Data Terbatas**.
7. Industri dengan kurang dari 5 ulasan tidak dihapus dari dataset penelitian. Ambang 5 hanya merupakan aturan tampilan dashboard untuk mengurangi risiko interpretasi berlebihan.

### PHASE 6 - Responsive UI
- Pastikan form dan landing page nyaman di mobile (breakpoint utama: smartphone, sesuai prioritas di PRD)
- Gunakan Tailwind CSS untuk styling responsif

### PHASE 7 - Testing
- Uji alur pengisian end-to-end (isi form → validasi Turnstile & Zod → submit via Server Action → data masuk database → halaman sukses)
- Uji duplicate handling dengan skenario NIM+Industri+Periode yang sama
- Uji export CSV menghasilkan format yang benar dan bisa langsung dibuka di Excel/Colab

---

## 5. Rancangan Integrasi Model (Fase 2 - Referensi Masa Depan)

Bagian ini **tidak dikerjakan pada MVP**, disiapkan sebagai referensi supaya transisi ke fase ini lebih mulus nanti.

### 5.1 Python API Sederhana

```python
# app.py (Flask, contoh minimal)
from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)
model = joblib.load('svm_model.pkl')
vectorizer = joblib.load('tfidf_vectorizer.pkl')

def preprocess(text):
    # cleaning, case folding, normalisasi slang kata magang, tokenisasi, 
    # dan penanganan negasi ("tidak", "kurang", "bukan")
    # (gunakan fungsi yang SAMA PERSIS dengan yang dipakai saat training di Colab)
    ...
    return cleaned_text

@app.route('/predict', methods=['POST'])
def predict():
    text = request.json.get('review')
    cleaned = preprocess(text)
    vector = vectorizer.transform([cleaned])
    prediction = model.predict(vector)[0]
    return jsonify({'sentiment': prediction})

if __name__ == '__main__':
    app.run(port=5000)
```

**Peringatan penting metodologis:**
- Fungsi `preprocess()` di API ini **harus identik** dengan preprocessing yang dipakai saat training model di Colab. Perbedaan sekecil apa pun (misal lupa lowercase, atau daftar stopword beda) dapat menurunkan akurasi prediksi.
- Model SVM saat training dilatih dengan parameter `class_weight='balanced'` untuk mengatasi potensi *class imbalance* pada corpus ulasan, dan dievaluasi utamanya dengan **Macro F1-Score**.

### 5.2 Pemanggilan dari Next.js

```typescript
// Contoh konsep service call dari server-side Next.js
const response = await fetch(`${process.env.PYTHON_API_URL}/predict`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ review: reviewText }),
});

const result = await response.json();
// Simpan result.sentiment ke Supabase pada server-side
```

**Rekomendasi:** jalankan pemanggilan ini secara **asynchronous** (menggunakan background worker/job yang sesuai dengan hosting), bukan langsung saat submit form—supaya proses submit ulasan mahasiswa tetap instan tanpa menunggu proses inferensi ML selesai.

### 5.3 Deployment Fase 2

- Python API bisa di-deploy terpisah (misal di server kecil / VPS / Railway / Render), tidak harus satu server dengan Next.js
- Cukup pastikan Next.js server-side bisa mengakses endpoint API tersebut lewat HTTP (URL disimpan sebagai environment variable, bukan hardcode)

---

## 6. Ringkasan Keputusan Teknis

| Keputusan | Alasan Singkat |
|---|---|
| Next.js + Supabase PostgreSQL untuk MVP | Cepat dikembangkan, validasi kuat, arsitektur modern satu repo |
| Server Actions + Zod Validation | Validasi ketat di backend, proteksi dari bypass client-side |
| RLS Strict (Blokir SELECT Publik) | Melindungi NIM dan privasi ulasan mentah mahasiswa dari scraping publik |
| Cloudflare Turnstile | Mencegah bot/spamming pengisian tanpa teka-teki captcha yang mengganggu UX |
| Minimal 50 Karakter Ulasan | Menjamin teks memiliki kekayaan konteks sentimen untuk pembobotan TF-IDF |
| Kolom `custom_industry_name` | Mengakomodasi industri baru tanpa mengotori master data sebelum dikurasi admin |
| Python API ditunda ke Fase 2 | Tidak ada kebutuhan fungsional real-time di MVP, hindari kompleksitas dini |
| Kolom `predicted_sentiment` disiapkan dari awal | Hindari migrasi skema database di kemudian hari |
| Tabel `industries` terpisah dengan UUID | Master data industri konsisten, ID independen tanpa ketergantungan urutan |
| Next.js Admin + Supabase Auth | Panel admin terintegrasi tanpa framework terpisah |
| Ranking utama minimal 5 ulasan | Mengurangi risiko bias/interpretasi berlebihan pada industri berdata minim |
| Prediksi via Asynchronous Job (Fase 2) | Submit form tetap cepat bagi mahasiswa |

---

## 7. Riwayat Revisi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.3 | 3 September 2026 | Sinkronisasi dengan PRD v1.6: adopsi Zod Schema Validation pada Server Actions, pengetatan RLS Supabase (blokir SELECT publik pada ulasan mentah), penambahan kolom `custom_industry_name` dan fitur kurasi industri, integrasi Cloudflare Turnstile & Informed Consent, pembaruan batas minimal 50 karakter ulasan, penyesuaian penanganan class imbalance SVM, dan perbaikan referensi versi ranking PRD. |
| 1.2 | 3 September 2026 | Migrasi stack MVP dari Laravel + MySQL + Filament menjadi Next.js + Supabase PostgreSQL + Supabase Auth + Tailwind CSS, serta menambahkan rancangan hosting Vercel dan deployment Supabase. |
| 1.1 | 3 September 2026 | Sinkronisasi dengan PRD v1.4, memperjelas Fase 2 tanpa tanggal yang tidak relevan, menetapkan UUID tanpa AUTO_INCREMENT, menetapkan Next.js Admin + Supabase Auth, dan menambahkan aturan ranking minimal 5 ulasan. |
| 1.0 | 29 Agustus 2026 | Draf awal dokumen rancangan teknis, berpasangan dengan PRD v1.3. |
