# 🎓 InternView — Portal Ulasan Pengalaman Magang Mahasiswa JTI Polinema

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

> **InternView** adalah platform web modern, aman, dan responsif yang dirancang khusus untuk mengumpulkan ulasan dan evaluasi pengalaman magang mahasiswa **Jurusan Teknologi Informasi (JTI) Politeknik Negeri Malang** secara terstruktur, terpercaya, dan anonim.

---

## 📌 Daftar Isi
- [Latar Belakang & Tujuan](#-latar-belakang--tujuan)
- [Fitur Utama](#-fitur-utama)
- [Arsitektur & Desain Sistem](#-arsitektur--desain-sistem)
- [Tech Stack](#-tech-stack)
- [Struktur Direktori](#-struktur-direktori)
- [Memulai & Instalasi](#-memulai--instalasi)
- [Konfigurasi Environment](#-konfigurasi-environment)
- [Skema Basis Data](#-skema-basis-data)
- [Panduan Penggunaan](#-panduan-penggunaan)

---

## 📖 Latar Belakang & Tujuan

Mahasiswa JTI Polinema menjalani program magang (baik MBKM maupun reguler) di berbagai industri dan instansi. Namun, informasi mengenai pengalaman nyata—seperti kultur kerja, bimbingan mentor, beban tugas, dan fasilitas kantor—sering kali tersebar secara informal dan belum terarsip rapi.

**InternView** hadir untuk:
1. **Bagi Mahasiswa**: Memberikan wadah pengisian ulasan yang cepat (3–5 menit), aman, dan anonim guna membantu mahasiswa tingkat bawah memilih mitra magang yang tepat.
2. **Bagi Jurusan**: Menyediakan data terstruktur untuk mengevaluasi kualitas kemitraan industri.
3. **Bagi Penelitian**: Menghasilkan dataset terstandardisasi untuk keperluan penelitian analisis sentimen ulasan magang (Text Preprocessing, Lexicon/Gold Test Set Annotation, TF-IDF, SVM).

---

## ✨ Fitur Utama

### 1. 🌐 Portal Publik & Landing Page (`/`)
- **Full Viewport Sections**: Setiap bagian (*Hero*, *Manfaat Utama*, dan *Informasi FAQ / CTA*) memenuhi 1 layar penuh (*1 section = 1 layar*) di berbagai ukuran layar HP maupun desktop.
- **Transisi Mulus**: Tampilan bersih tanpa garis pembatas yang mengganggu pandangan (*seamless flow*).
- **Akses Cepat**: Tombol panggilan aksi (CTA) yang menonjol mengarahkan mahasiswa langsung ke pengisian form tanpa perlu mendaftar atau login rumit.

### 2. 📝 Formulir Ulasan Magang Interaktif (`/review`)
- **Pengisian Cepat**: Dirancang selesai dalam 3–5 menit.
- **Validasi Data Ketat**: Menggunakan Zod di sisi klien dan Server Action di sisi server untuk integritas data.
- **Pilihan Industri Dinamis**: Daftar mitra resmi JTI Polinema beserta opsi input industri kustom (*Usulan Mahasiswa*).
- **Komponen Rating Bintang**: Input interaktif 1–5 bintang dengan label jelas dan konfirmasi nilai.
- **Privasi & Keamanan**: NIM hanya disimpan untuk verifikasi mencegah manipulasi ulasan duplikat dan tidak dipublikasikan ke publik. Dilengkapi anti-spam Cloudflare Turnstile.
- **Selebrasi Interaktif**: Konfeti animasi ceria (*Canvas Confetti*) saat ulasan berhasil dikirim.

### 3. 📊 Dashboard Pengelola & Admin (`/admin`)
- **Docked SIAKAD-Style Layout**: Tata letak tetap (*fixed viewport*) di mana hanya tabel data yang dapat di-*scroll* secara independen, terinspirasi kenyamanan portal SIAKAD.
- **Sidebar Navigasi Terpadu**:
  - 📋 **Data Ulasan**: Tabel master ulasan lengkap dengan pencarian kata kunci, filter industri, filter rating, filter Gold Test Set, dan pelabelan manual sentimen (*Positif / Netral / Negatif*).
  - 👥 **Data Mahasiswa**: Rekapitulasi kontributor mahasiswa berdasarkan NIM, total ulasan, industri terakhir, divisi, periode, rating rata-rata, dan modal riwayat ulasan.
  - 🏢 **Data Perusahaan**: Pemetaan mitra magang resmi vs usulan kustom, divisi paling populer, total ulasan, rating, dan modal ulasan per perusahaan.
- **Ekspor Data CSV**: Fitur unduh dataset instan dalam format CSV siap olah untuk analisis riset lanjutan.

---

## 🎨 Arsitektur & Desain Sistem

Antarmuka **InternView** mengadopsi prinsip **Skylearn Design System** yang hangat, modern, dan berfokus pada aksesibilitas:
- **Sky Blue (`#3B82F6`)**: Warna merek utama untuk tombol aksi (CTA), link navigasi, dan status aktif.
- **Leaf Green (`#22C55E`)**: Aksen status positif, kemitraan resmi, dan tombol ekspor.
- **Sun Yellow (`#FBBF24`)**: Aksen rating bintang dan status pencapaian.
- **Ink Navy (`#0F172A`)**: Tipografi tajam yang nyaman di mata untuk keterbacaan maksimal.
- **Surface (`#F8FAFC`) & Outline (`#E2E8F0`)**: Latar belakang lembut dan garis tepi bersih.
- **Tipografi**: Menggunakan kombinasi font display modern (*Nunito*) dan font bodi ramah disleksia (*Atkinson Hyperlegible*).

---

## 🛠 Tech Stack

| Lapisan | Teknologi |
|---|---|
| **Frontend Framework** | [Next.js 16 (App Router)](https://nextjs.org/) & [React 19](https://react.dev/) |
| **Bahasa Pemrograman** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling & Desain** | [Tailwind CSS v4](https://tailwindcss.com/) & Skylearn Design Tokens |
| **Basis Data & Backend** | [Supabase (PostgreSQL)](https://supabase.com/) & Supabase SSR Client |
| **Validasi Skema** | [Zod](https://zod.dev/) |
| **Ikonografi** | [Lucide React](https://lucide.dev/) |
| **Animasi & Interaksi** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Anti-Bot & Keamanan** | [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) |

---

## 📁 Struktur Direktori

```text
Bismillah-Skripsi/
├── src/
│   ├── app/                      # Next.js App Router (Rute & Layout)
│   │   ├── admin/                # Halaman Dashboard Admin (/admin)
│   │   ├── review/               # Halaman Formulir Pengisian Ulasan (/review)
│   │   ├── globals.css           # Global Styles & Tailwind CSS v4 Theme
│   │   ├── layout.tsx            # Root Layout Aplikasi
│   │   └── page.tsx              # Landing Page Utama (/)
│   ├── components/               # Komponen UI Reusable
│   │   ├── AdminDashboard.tsx    # Dashboard Admin Lengkap (Tabel, Filter, Modal)
│   │   ├── ReviewForm.tsx        # Form Pengisian Ulasan + Rating Bintang
│   │   ├── Navbar.tsx            # Header Navigasi Aplikasi
│   │   └── Footer.tsx            # Footer Aplikasi
│   ├── lib/                      # Utilitas, Layanan Data, & Server Actions
│   │   ├── actions/              # Next.js Server Actions (Submit, Update, Export)
│   │   ├── validations/          # Skema Validasi Zod (Review)
│   │   ├── data-service.ts       # Query Data Supabase & Fallback Data Mock
│   │   └── supabase-client.ts    # Inisialisasi Klien Supabase
│   └── types/                    # Definisi Tipe TypeScript
│       └── database.ts           # Skema Tipe Entitas Ulasan & Industri
├── supabase/                     # Skrip Migrasi & Skema SQL Supabase
├── public/                       # Asset Statis (Gambar, Favicon)
├── Design-Skripsi.md             # Panduan Desain Sistem Skylearn
├── .env.example                  # Template Variabel Lingkungan
├── package.json                  # Dependensi & Skrip Proyek
└── README.md                     # Dokumentasi Proyek
```

---

## 🚀 Memulai & Instalasi

### Prasyarat
Pastikan sistem Anda telah terpasang:
- **Node.js** versi 18.18+ atau 20+
- **npm**, **yarn**, atau **pnpm**

### Langkah Pemasangan

1. **Clone repositori:**
   ```bash
   git clone https://github.com/salsabilamhda/internview.git
   cd internview
   ```

2. **Pasang dependensi:**
   ```bash
   npm install
   ```

3. **Salin file konfigurasi environment:**
   ```bash
   cp .env.example .env.local
   ```
   *Lengkapi kredensial Supabase Anda pada `.env.local`.*

4. **Jalankan server pengembangan (*Development Server*):**
   ```bash
   npm run dev
   ```

5. **Buka aplikasi:**
   Akses [http://localhost:3000](http://localhost:3000) melalui browser Anda.

---

## ⚙️ Konfigurasi Environment

Buat file `.env.local` pada direktori *root* dan isi nilai berikut:

```env
# URL & Kunci Akses Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Cloudflare Turnstile (Anti-Spam & Bot)
NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x4AAAAAA...
TURNSTILE_SECRET_KEY=0x4AAAAAA...

# Kredensial Akses Default Admin
ADMIN_DEFAULT_EMAIL=admin@polinema.ac.id
ADMIN_DEFAULT_PASSWORD=AdminMagangJTI2026!
```

---

## 🗄️ Skema Basis Data

Tabel utama yang digunakan pada database PostgreSQL Supabase:

### 1. `industries` (Daftar Industri Mitra)
- `id` (UUID, Primary Key)
- `name` (TEXT, Nama Perusahaan / Instansi)
- `created_at` (TIMESTAMPTZ)

### 2. `internship_reviews` (Data Ulasan Magang Mahasiswa)
- `id` (UUID, Primary Key)
- `nim` (VARCHAR(12), Terenkripsi / Disimpan untuk validasi duplikasi)
- `industry_id` (UUID, Foreign Key ke `industries.id`, nullable untuk kustom)
- `custom_industry_name` (TEXT, Nama instansi jika diisi manual)
- `division` (TEXT, Posisi atau divisi magang)
- `period` (TEXT, Periode semester pelaksanaan magang)
- `rating` (INTEGER, Skala 1 sampai 5)
- `review` (TEXT, Teks ulasan pengalaman mahasiswa)
- `is_gold_labeled` (BOOLEAN, Penanda data uji anotasi manual)
- `manual_label` (VARCHAR, 'positif' | 'netral' | 'negatif')
- `predicted_sentiment` (VARCHAR, Prediksi model)
- `created_at` (TIMESTAMPTZ)

---

## 💻 Panduan Penggunaan

### 1. Menulis Ulasan Baru
1. Buka halaman utama dan klik tombol **"Tulis Ulasan Sekarang"** atau kunjungi rute `/review`.
2. Masukkan **NIM**, pilih **Nama Industri Mitra** (atau ketik industri kustom jika tidak ada di daftar), pilih **Divisi**, dan tentukan **Periode Magang**.
3. Berikan penilaian bintang (**Rating 1–5**) dan tuliskan ulasan pengalaman Anda secara jujur.
4. Centang persetujuan anonimitas dan tekan tombol **"Kirim Ulasan"**.

### 2. Mengakses Dashboard Admin
1. Kunjungi rute `/admin` atau klik tombol **"Dashboard"** pada navbar atas.
2. Gunakan menu navigasi sebelah kiri:
   - **Data Ulasan**: Melihat, mencari, menyaring, dan melabeli data ulasan.
   - **Data Mahasiswa**: Memantau daftar mahasiswa yang telah berkontribusi.
   - **Data Perusahaan**: Memantau statistik ulasan dari setiap mitra industri.
3. Klik tombol hijau **"Export CSV"** di pojok kanan atas untuk mengunduh seluruh data dalam format spreadsheet.

---

## 📄 Lisensi

Proyek ini dikembangkan untuk kebutuhan penelitian dan pengembangan akademik di lingkungan **Jurusan Teknologi Informasi Politeknik Negeri Malang**. Hak cipta dilindungi undang-undang.
