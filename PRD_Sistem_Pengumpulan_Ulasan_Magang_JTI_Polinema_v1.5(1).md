# Product Requirements Document (PRD)
## Sistem Pengumpulan Ulasan Pengalaman Magang Mahasiswa JTI Polinema

**Versi:** 1.6  
**Tanggal:** 3 September 2026  
**Status:** Draft  
**Target MVP:** September 2026  
**Mulai pengumpulan dataset:** Pertengahan Oktober 2026

---

## 1. Ringkasan Produk

Sistem merupakan website sederhana yang digunakan untuk mengumpulkan **ulasan dan pengalaman mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang setelah melaksanakan kegiatan magang di industri**.

Data yang dikumpulkan akan menjadi dataset penelitian untuk **analisis sentimen ulasan mahasiswa terhadap industri magang**.

Website tidak ditujukan untuk menjadi sistem administrasi magang. Oleh karena itu, proses pengisian harus singkat, sederhana, dan nyaman bagi mahasiswa.

Data yang terkumpul nantinya akan digunakan untuk proses:

> **Data Ulasan → Preprocessing → Pemisahan Data → Weak Labeling dengan Lexicon → Gold Test Set dengan Anotasi Manual → TF-IDF → SVM + Stratified K-Fold Cross-Validation pada Data Training → Evaluasi Final terhadap Gold Test Set → Analisis Hasil → Dashboard**

Dashboard merupakan **nilai tambah/pemanfaatan hasil penelitian**, bukan fokus utama sistem pengumpulan data.

---

## 2. Latar Belakang

Mahasiswa JTI Polinema memiliki pengalaman yang berbeda ketika melaksanakan kegiatan magang di berbagai industri. Pengalaman tersebut dapat berupa pengalaman positif, netral, maupun negatif dan sering kali disampaikan dalam bentuk teks bebas.

Data pengalaman tersebut memiliki potensi untuk digunakan sebagai sumber informasi dalam mengevaluasi kondisi tempat magang. Namun, apabila hanya dikumpulkan dalam bentuk tanggapan biasa, informasi tersebut sulit dianalisis secara sistematis ketika jumlahnya semakin banyak.

Oleh karena itu, dibutuhkan sebuah media sederhana untuk mengumpulkan pengalaman mahasiswa secara terstruktur, khususnya dalam bentuk **ulasan teks**, sehingga data tersebut dapat digunakan dalam penelitian analisis sentimen.

---

## 3. Tujuan Produk

### Tujuan utama

Menyediakan media pengumpulan data yang:

1. mudah digunakan mahasiswa
2. dapat diakses melalui browser
3. memungkinkan mahasiswa memberikan ulasan pengalaman magang
4. menyimpan data secara terstruktur
5. menghasilkan dataset yang siap digunakan untuk penelitian analisis sentimen

### Tujuan sekunder

Menyediakan data pendukung yang nantinya dapat digunakan untuk:

- melihat distribusi rating
- membandingkan industri
- melakukan analisis sentimen
- membuat ranking industri
- membuat dashboard evaluasi

---

## 4. Target Pengguna

### Primary User: Mahasiswa JTI Polinema

Mahasiswa yang:

- pernah atau sedang mengikuti kegiatan magang
- memiliki pengalaman pada industri tertentu
- bersedia memberikan ulasan mengenai pengalaman magangnya

### Karakteristik pengguna

Pengguna tidak diasumsikan memiliki kemampuan teknis.

Oleh karena itu, antarmuka harus:

- sederhana
- jelas
- mobile-friendly
- tidak menggunakan istilah teknis
- tidak membutuhkan proses login yang rumit

---

## 5. Prinsip Utama Produk

Website harus mengikuti prinsip:

> **"Isi sebentar, ceritakan pengalamanmu, selesai."**

Karena tujuan utama website adalah memperoleh **data teks yang natural**, mahasiswa sebaiknya diberi ruang untuk menulis dengan gaya bahasa mereka sendiri.

Jangan membuat form terlalu panjang.

---

## 6. User Flow

Alur utama:

```text
Landing Page
     ↓
Penjelasan singkat
     ↓
Form Pengalaman Magang
     ↓
Validasi
     ↓
Konfirmasi
     ↓
Data disimpan
     ↓
Halaman Terima Kasih
```

Jika mahasiswa memiliki pengalaman magang lain:

```text
Submit
  ↓
"Masih punya pengalaman magang lain?"
  ↓
      Ya
      ↓
Kembali ke Form
```

Mahasiswa tidak perlu membuat akun.

---

## 7. Struktur Halaman

### 7.1 Landing Page

#### Tujuan

Memberikan pemahaman singkat mengenai tujuan website sebelum mahasiswa mengisi form.

#### Konten

**Hero section**

> **Ceritakan Pengalaman Magangmu**

Subheadline:

> Pengalamanmu dapat membantu JTI Polinema memahami pengalaman mahasiswa di berbagai industri tempat magang.

CTA:

> **Ceritakan Pengalamanmu**

### Informasi singkat

- siapa yang dapat mengisi
- tujuan pengumpulan data
- estimasi waktu pengisian
- informasi mengenai penggunaan data

Contoh:

> Form ini ditujukan bagi mahasiswa JTI Polinema yang memiliki pengalaman magang. Data yang diberikan akan digunakan untuk keperluan penelitian dan evaluasi secara agregat.

---

## 8. Form Pengalaman Magang

Form dibuat dalam satu halaman atau beberapa langkah pendek.

### Section A. Informasi Mahasiswa

#### Jaminan Privasi & Anonimitas

Pada bagian atas form ditampilkan penegasan privasi secara jelas:

> 🔒 **Ulasanmu 100% Anonim**: NIM hanya digunakan sebagai identifier internal untuk memvalidasi bahwa ulasan berasal dari mahasiswa JTI Polinema dan mencegah pengisian ganda. NIM dan identitasmu tidak akan pernah dipublikasikan di dashboard atau laporan skripsi mana pun.

#### NIM

**Type:** Text input

**Required:** Ya

**Validasi:**

- hanya angka
- panjang sesuai format NIM JTI

NIM digunakan sebagai **identifier internal** untuk membedakan pengalaman mahasiswa.

NIM **tidak ditampilkan pada dashboard publik**.

---

### Section B. Informasi Magang

#### Industri tempat magang

**Type:** Dropdown + Input Kondisional (untuk opsi "Lainnya")

**Required:** Ya

Mahasiswa memilih industri dari daftar yang sudah disediakan.

Tujuannya agar nama industri konsisten untuk agregasi dan perankingan.

Contoh:

```text
Pilih industri
├── PT A
├── PT B
├── PT C
├── ...
└── Lainnya (Industri belum terdaftar)
```

**Mekanisme Penanganan Opsi "Lainnya":**
- Jika mahasiswa memilih **"Lainnya"**, sistem secara dinamis memunculkan input teks: *"Masukkan Nama Industri / Perusahaan"*.
- Nilai teks ini disimpan ke kolom `custom_industry_name` di database, sementara `industry_id` dihubungkan ke ID khusus penampung sementara (*placeholder* `"Lainnya / Perlu Kurasi"`).
- Admin kemudian dapat mengkurasi atau memetakan nama tersebut ke entri industri resmi di tabel master `industries` sebelum dataset diekspor untuk analisis penelitian.
- Hal ini mencegah duplikasi penulisan (seperti *"Shopee"*, *"PT Shopee"*, *"PT. Shopee Indonesia"*) yang dapat memecah data industri.

---

#### Periode magang

**Type:** Dropdown

**Required:** Ya

Format yang digunakan:

```text
Ganjil 2025/2026
Genap 2025/2026
Ganjil 2026/2027
Genap 2026/2027
...
```

Penggunaan periode semester membuat sistem jauh lebih sederhana dibandingkan meminta tanggal mulai dan tanggal selesai.

---

#### Bidang/Divisi

**Type:** Dropdown dengan opsi "Lainnya" atau Text input

**Required:** Ya

Contoh:

- Software Development
- IT Support / Infrastructure
- Data & Artificial Intelligence
- Network & Security
- UI/UX Design & Product
- Administration
- Lainnya

---

### Section C. Persetujuan Etika Penelitian & Keamanan

#### Persetujuan Etika (*Informed Consent*)

**Type:** Checkbox

**Required:** Ya (Wajib dicentang untuk submit)

Teks persetujuan:

> [x] *Saya menyatakan bahwa ulasan ini adalah pengalaman pribadi saya yang sebenarnya selama kegiatan magang, disampaikan dengan itikad baik, serta tidak membocorkan rahasia dagang atau informasi sensitif perusahaan (Non-Disclosure Agreement).*

#### Proteksi Anti-Bot / Anti-Spam

Form dilengkapi proteksi otomatis (seperti **Cloudflare Turnstile**) yang tidak memberatkan pengguna (tanpa teka-teki visual rumit) untuk memastikan pengisian dilakukan oleh manusia dan mencegah *spamming/trolling* bot.

---

## 9. Rating Pengalaman

### Pertanyaan

> **Bagaimana pengalamanmu selama magang di industri tersebut?**

**Type:** Rating 1–5

```text
☆ ☆ ☆ ☆ ☆
```

Keterangan:

| Rating | Arti |
|---:|---|
| 1 | Sangat tidak puas |
| 2 | Tidak puas |
| 3 | Cukup |
| 4 | Puas |
| 5 | Sangat puas |

Rating menjadi **data pendukung**, bukan label sentimen utama.

Rating dan hasil analisis sentimen tidak harus selalu sama.

---

## 10. Ulasan Pengalaman

Ini adalah **field terpenting dalam sistem**.

### Pertanyaan

> **Ceritakan pengalamanmu selama magang di industri tersebut.**

**Type:** Long text / textarea

**Required:** Ya (Minimal 50 karakter, disarankan 10–15 kata)

### Helper text

> Tidak perlu formal. Ceritakan pengalamanmu dengan bahasamu sendiri. Pengalaman yang menyenangkan maupun kurang menyenangkan sama-sama berharga. Kamu bisa menceritakan suasana lingkungan kerja, bimbingan mentor, beban tugas yang diberikan, fasilitas kantor, atau kultur tim.

Contoh placeholder:

> "Ceritakan bagaimana pengalamanmu selama magang, seperti lingkungan kerja, kegiatan yang dilakukan, bimbingan mentor, atau hal lain yang menurutmu berkesan..."

### Rekomendasi

Tidak perlu memberikan pilihan:

- kelebihan
- kekurangan
- pembimbing
- fasilitas
- lingkungan
- pekerjaan

sebagai field terpisah.

Biarkan mahasiswa **menulis secara bebas**.

Hal ini membuat data teks lebih natural dan cocok untuk corpus sentiment analysis.

Sistem menyediakan **indikator *character counter*** interaktif di bawah textarea (misal: indikator berubah hijau saat mencapai minimal 50 karakter) untuk membantu mahasiswa memberikan ulasan yang cukup berbobot dan bernilai konteks bagi pembentukan vektor TF-IDF.

---

## 11. Aturan Pengisian Berulang

### Aturan

> **Satu mahasiswa dapat mengirimkan lebih dari satu ulasan selama kombinasi industri dan periode berbeda.**

Identitas satu pengalaman:

```text
NIM + Industri + Periode
```

### Contoh

| NIM | Industri | Periode | Status |
|---|---|---|---|
| 001 | PT A | Ganjil 2025/2026 | ✅ |
| 001 | PT A | Genap 2025/2026 | ✅ |
| 001 | PT B | Ganjil 2025/2026 | ✅ |
| 001 | PT A | Ganjil 2025/2026 | ❌ Duplikat |

Dengan demikian, mahasiswa yang melakukan **extend dari semester ganjil ke semester genap** dapat memberikan dua ulasan.

Sistem **tidak perlu mendeteksi apakah pengisian kedua merupakan extend atau magang baru**.

---

## 12. Duplicate Handling

Jika mahasiswa memasukkan:

> NIM = 001  
> Industri = PT A  
> Periode = Ganjil 2025/2026

dan kombinasi tersebut sudah ada, sistem menampilkan:

> **Pengalaman untuk industri dan periode tersebut sudah pernah kamu kirimkan. Jika memiliki pengalaman di industri atau periode lain, kamu tetap dapat mengisinya.**

Kemudian pengguna dapat kembali ke form.

### Logika

```text
NIM + Industri + Periode
           ↓
       Cek database
       /              Ada          Tidak ada
     ↓               ↓
  Tolak            Simpan
```

Tidak perlu membuat mekanisme duplicate detection yang lebih kompleks.

---

## 13. Validasi Form

| Field | Required | Validasi |
|---|---|---|
| NIM | Ya | Format NIM JTI (angka, panjang karakter sesuai) |
| Industri | Ya | Harus dipilih dari daftar |
| Nama Industri Kustom | Kondisional | Wajib diisi jika opsi "Lainnya" dipilih |
| Periode | Ya | Harus dipilih |
| Bidang/Divisi | Ya | Tidak kosong |
| Rating | Ya | 1–5 |
| Ulasan | Ya | Minimal 50 karakter |
| Persetujuan Etika | Ya | Wajib dicentang (*Informed Consent*) |
| Proteksi Anti-Bot | Ya | Token Cloudflare Turnstile terverifikasi di server |

Batas minimal ulasan ditetapkan **minimal 50 karakter** (setara ~10–15 kata) untuk memastikan ulasan mengandung konteks sentimen yang cukup bagi pembobotan TF-IDF dan tidak hanya berupa satu frasa singkat seperti *"Bagus"* atau *"Kurang suka"*.

---

## 14. Database

Struktur MVP:

### `internship_reviews`

| Field | Tipe konseptual | Keterangan |
|---|---|---|
| id | UUID | Primary key yang dibuat oleh aplikasi, bukan AUTO_INCREMENT |
| nim | varchar(15) | Identifier mahasiswa (tidak ditampilkan ke publik) |
| industry_id | UUID | Foreign Key yang merujuk ke tabel `industries(id)` |
| custom_industry_name | nullable varchar(150) | Diisi nama industri jika mahasiswa memilih opsi "Lainnya" |
| period | varchar(30) | Periode magang (semester) |
| division | varchar(100) | Bidang/divisi |
| rating | integer | 1–5 |
| review | text | Teks ulasan pengalaman mahasiswa (minimal 50 karakter) |
| is_gold_labeled | boolean | Penanda apakah data termasuk gold test set |
| manual_label | nullable varchar(10) | Label manual gold test set: positif/netral/negatif |
| predicted_sentiment | nullable varchar(10) | Hasil prediksi model SVM (diisi otomatis, hanya aktif pada Fase 2 setelah model final) |
| predicted_at | nullable datetime | Waktu prediksi otomatis dilakukan |
| created_at | datetime | Waktu pengisian |
| updated_at | datetime | Waktu modifikasi terakhir |

### Catatan tentang kolom prediksi otomatis

Kolom `predicted_sentiment` dan `predicted_at` **disiapkan sejak awal (MVP)**, tetapi **tidak digunakan/tetap NULL** selama Fase 1 (murni pengumpulan data). Kolom ini baru mulai terisi setelah model SVM final tersedia dan diintegrasikan (lihat Bagian 17.7 dan Dokumen Rancangan Teknis).

Tujuan menyiapkan kolom ini di awal adalah untuk **menghindari migrasi skema database besar-besaran nanti** ketika integrasi model sudah siap dilakukan.

### Catatan metodologis

Kolom `is_gold_labeled` dan `manual_label` digunakan untuk membantu pengelolaan data penelitian.

Pada saat pengumpulan data, kedua kolom tersebut dapat bernilai:

```text
is_gold_labeled = false
manual_label = NULL
```

Setelah gold test set ditentukan dan dianotasi secara manual:

```text
is_gold_labeled = true
manual_label = positif / netral / negatif
```

Gold test set harus dipisahkan dari proses pembentukan label weakly supervised pada data training.

### Constraint

Kombinasi:

```text
nim + industry_id + period
```

dibuat **unique**.

---

## 15. Admin

Untuk MVP, admin tidak perlu memiliki dashboard yang kompleks.

Minimal admin dapat:

### Melihat data

```text
No | Industri | Periode | Divisi | Rating | Ulasan | Tanggal
```

### Filter

- industri
- periode
- rating

### Export

**CSV / Excel**

Ini fitur yang sangat penting karena data nantinya akan digunakan untuk penelitian analisis sentimen.

Flow:

```text
Database
    ↓
Admin
    ↓
Export CSV
    ↓
Dataset penelitian
```

Admin nantinya juga dapat mengelola status gold test set dan label manual apabila proses anotasi dilakukan melalui sistem.

---

## 16. Dashboard Analisis

Dashboard **bukan bagian prioritas MVP website pengumpulan data**.

Dashboard dapat dikembangkan setelah dataset dan model analisis sentimen tersedia.

Output yang direncanakan:

### Ringkasan

- total ulasan
- jumlah industri
- jumlah mahasiswa
- persentase sentimen

### Distribusi Sentimen

```text
Positif  ████████████████ 70%
Netral   █████             20%
Negatif  ██                10%
```

### Ranking Industri

Ranking utama dihitung berdasarkan **persentase sentimen positif** pada masing-masing industri yang memenuhi ambang minimal 5 ulasan.

```text
🥇 Industri A — 82% positif — 11 ulasan
🥈 Industri B — 75% positif — 8 ulasan
🥉 Industri C — 67% positif — 6 ulasan
```

Jumlah ulasan wajib ditampilkan bersama persentase sentimen agar pengguna tidak menilai persentase tanpa melihat ukuran data.

### Ambang Batas Tampilan Ranking

- Ranking utama hanya menampilkan perusahaan/industri yang memiliki **minimal 5 ulasan**.
- Ranking disusun berdasarkan **persentase sentimen positif** dari ulasan yang terkumpul pada masing-masing industri.
- Jumlah ulasan wajib ditampilkan bersama persentase sentimen agar pengguna memiliki konteks terhadap hasil ranking.
- Perusahaan/industri dengan kurang dari 5 ulasan tetap dapat ditampilkan pada bagian **Data Terbatas**, tetapi tidak dimasukkan ke dalam ranking utama.
- Data Terbatas diberi keterangan bahwa jumlah ulasan masih terbatas sehingga hasil sentimen belum dapat digunakan sebagai gambaran yang kuat mengenai industri tersebut.
- Ambang batas 5 ulasan merupakan **aturan tampilan produk**, bukan batas statistik dan bukan syarat validitas dataset penelitian.
- Industri dengan kurang dari 5 ulasan **tidak dihapus dari dataset penelitian** dan tetap dapat digunakan dalam analisis penelitian sesuai kriteria penelitian yang ditetapkan.

Contoh tampilan:

```text
⚠️ PT Karya Mandiri — Data Terbatas (2 ulasan)
Hasil sentimen masih memiliki data terbatas dan perlu ditafsirkan dengan hati-hati.
```

Tujuan aturan ini adalah mengurangi risiko interpretasi berlebihan, misalnya hasil 100% positif yang hanya berasal dari 1-2 ulasan.

### Informasi pendukung

- kata dominan pada ulasan positif
- kata dominan pada ulasan negatif
- contoh ulasan representatif
- distribusi rating
- tren sentimen berdasarkan periode

Informasi pendukung tersebut digunakan untuk menjelaskan hasil sentimen secara umum. Sistem **tidak melakukan aspect extraction atau Aspect-Based Sentiment Analysis (ABSA)**.

---

## 17. Metodologi Analisis Sentimen

Website **tidak melakukan analisis sentimen pada saat mahasiswa mengisi form**.

Data dikumpulkan terlebih dahulu. Setelah dataset penelitian tersedia, analisis dilakukan secara terpisah.

### Unit analisis

> **Document-level**

Sehingga:

> **1 ulasan = 1 dokumen**

ABSA tidak digunakan.

### Pipeline penelitian

```text
Data Ulasan
     ↓
Cleaning
     ↓
Case Folding
     ↓
Normalisasi
     ↓
Tokenisasi
     ↓
Pemisahan Data
     ├──────────────────────┐
     ↓                      ↓
Data Training          Gold Test Set
     ↓                      ↓
Lexicon-Based          Anotasi Manual
Labeling               sebagai Ground Truth
     ↓                      ↓
Weak Labels             Gold Labels
     ↓                      │
TF-IDF                    │
     ↓                      │
SVM                       │
     ↓                      │
Stratified K-Fold          │
Cross-Validation           │
pada Data Training         │
     └──────────┬───────────┘
                ↓
       Evaluasi Final
       terhadap Gold Test Set
                ↓
        Accuracy, Precision,
        Recall, F1-Score
                ↓
         Analisis Hasil
                ↓
             Dashboard
```

### 17.1 Weak Labeling

Data training diberi label secara otomatis menggunakan pendekatan **lexicon-based labeling** (menggunakan leksikon sentimen bahasa Indonesia, seperti InSet Lexicon atau SenticNet bahasa Indonesia).

Proses penilaian memperhitungkan kata negasi (seperti *"tidak"*, *"kurang"*, *"bukan"*) yang membalik polaritas kata berikutnya.

Penetapan kelas weak labels ditentukan berdasarkan ambang batas (*threshold*):

- **Positif**: Skor Polaritas $> +0.05$
- **Negatif**: Skor Polaritas $< -0.05$
- **Netral**: $-0.05 \le \text{Skor Polaritas} \le +0.05$

Label tersebut diperlakukan sebagai **weak labels**, bukan sebagai ground truth final.

Tujuannya adalah menyediakan label dalam jumlah yang cukup untuk melatih model klasifikasi tanpa harus melakukan anotasi manual terhadap seluruh dataset.

### 17.2 Gold Test Set

Sebagian data disisihkan sebagai **gold test set**, dengan proporsi awal sekitar **20–30% dari dataset yang telah memenuhi kriteria penelitian**.

Pengambilan sampel dilakukan menggunakan teknik **Stratified Random Sampling** (mempertimbangkan variasi industri dan perkiraan polaritas) agar gold test set representatif dan tidak bias terhadap industri tertentu.

Data tersebut **tidak digunakan untuk melatih model**.

Setiap ulasan pada gold test set diberi label secara manual:

- Positif
- Netral
- Negatif

Label manual tersebut menjadi **ground truth** untuk evaluasi akhir.

### 17.3 Anotasi Manual

Anotasi gold test set perlu direncanakan sebelum eksperimen.

Idealnya, anotasi dilakukan oleh **minimal dua anotator independen** yang memahami definisi kelas sentimen yang telah ditetapkan. Apabila terdapat perbedaan label, perbedaan tersebut diselesaikan berdasarkan pedoman anotasi yang disepakati.

Jika memungkinkan, tingkat kesepakatan antar-anotator dapat dihitung menggunakan ukuran **inter-annotator agreement**, misalnya Cohen's Kappa untuk dua anotator.

Jika penelitian menggunakan satu anotator karena keterbatasan waktu atau sumber daya, hal tersebut harus dinyatakan secara transparan sebagai keterbatasan penelitian dan pedoman anotasi harus dibuat sejelas mungkin.

### 17.4 TF-IDF

Pembobotan TF-IDF dilakukan setelah pembagian data.

**TF-IDF hanya di-fit menggunakan data training**. Gold test set tidak boleh digunakan untuk membangun vocabulary atau menghitung parameter pembobotan yang digunakan model.

Gold test set hanya digunakan pada tahap evaluasi akhir.

### 17.5 SVM

Model klasifikasi SVM dilatih menggunakan data training yang telah memperoleh weak labels.

Untuk mengantisipasi potensi **ketidakseimbangan kelas (*class imbalance*)**—di mana ulasan magang umumnya didominasi ulasan positif—model SVM dikonfigurasi dengan parameter `class_weight='balanced'` agar bobot penalti seimbang untuk kelas minoritas (negatif).

Validasi internal pada data training menggunakan **Stratified K-Fold Cross-Validation** agar proporsi kelas pada setiap fold tetap relatif terjaga.

Untuk dataset kecil, jumlah fold harus disesuaikan dengan jumlah sampel pada kelas minoritas. **5-fold** dapat digunakan sebagai pilihan awal apabila jumlah sampel pada setiap kelas memungkinkan. Jika jumlah data per kelas terlalu kecil, jumlah fold perlu diturunkan.

Cross-validation digunakan untuk membantu mengevaluasi dan memilih konfigurasi model pada data training. **Performa akhir model tetap dilaporkan berdasarkan prediksi terhadap gold test set**, bukan berdasarkan label weak pada data training.

### 17.6 Evaluasi Final

Prediksi model terhadap gold test set dibandingkan dengan label manual sebagai ground truth.

Metrik utama:

- **Macro F1-Score** (metrik utama untuk mengevaluasi kualitas model secara adil pada kelas yang tidak seimbang)
- Accuracy
- Macro Precision & Macro Recall
- Confusion Matrix (untuk menganalisis pola kesalahan klasifikasi pada masing-masing kelas secara mendalam)

### 17.7 Integrasi Model (Fase Lanjutan, Bukan MVP)

Selama Fase 1 (MVP), website **tidak melakukan prediksi sentimen otomatis**. Seluruh proses pelabelan, training, dan evaluasi dilakukan secara terpisah (di Google Colab), menggunakan data yang di-export dari admin panel.

Setelah model SVM dinyatakan final (lolos evaluasi terhadap gold test set), model dapat diintegrasikan ke sistem melalui **layanan API terpisah** agar ulasan baru yang masuk dapat langsung diklasifikasikan secara otomatis.

Detail arsitektur integrasi ini dijelaskan pada **Dokumen Rancangan Teknis** yang menyertai PRD ini, dan **tidak menjadi bagian dari scope MVP**.

---

## 18. Non-Functional Requirements

### Usability

Website harus dapat diselesaikan mahasiswa dalam waktu singkat.

Target awal:

> **≤ 3–5 menit**

### Responsive

Harus nyaman digunakan melalui:

- smartphone
- tablet
- laptop/desktop

Prioritas utama adalah **smartphone**, karena mahasiswa kemungkinan besar mengakses form melalui HP.

### Performance

Halaman form harus ringan dan tidak membutuhkan asset yang berlebihan.

### Security & Data Protection

Minimal:

- Validasi ketat di sisi server via Next.js Server Actions dengan skema Zod
- Sanitasi input dan pencegahan SQL Injection secara otomatis oleh Supabase
- Proteksi anti-bot/spam menggunakan Cloudflare Turnstile
- **Row Level Security (RLS)**: Publik (`anon`) TIDAK memiliki izin `SELECT` pada tabel `internship_reviews`. Pembacaan data mentah dan NIM hanya diizinkan untuk Admin (`authenticated`).
- HTTPS wajib aktif pada seluruh lingkungan publik
- NIM tidak ditampilkan pada dashboard publik atau respons API publik mana pun

### Privacy

Data mahasiswa harus diperlakukan sebagai data penelitian.

Dashboard publik sebaiknya hanya menampilkan data agregat.

Contoh:

> Industri A memiliki 78% sentimen positif.

Bukan:

> NIM 234567 memberikan ulasan...

---

## 18.1 Tech Stack

### Fase 1 (MVP — Website Pengumpulan Data)

| Komponen | Pilihan | Alasan |
|---|---|---|
| Frontend + server-side logic | **Next.js** | Mendukung React, routing, server-side logic/API route, dan cocok untuk form, admin, serta dashboard dalam satu project |
| Styling | **Tailwind CSS** | Mempercepat pembuatan UI responsif dan mobile-first |
| Database | **Supabase PostgreSQL** | PostgreSQL terkelola, SQL, relasi antar tabel, dan integrasi dengan Next.js |
| Database access | **Supabase JavaScript client** | Akses data tanpa perlu membangun backend CRUD terpisah untuk MVP |
| Admin authentication | **Supabase Auth** | Login hanya untuk admin, mahasiswa tetap dapat mengisi form tanpa akun |
| Admin panel | **Halaman admin internal pada Next.js** | Cukup untuk melihat, filter, gold labeling, dan export data tanpa framework admin tambahan |
| Hosting aplikasi | **Vercel** | Integrasi langsung dengan Next.js dan deployment berbasis Git |
| Hosting database | **Supabase** | PostgreSQL dikelola sebagai layanan cloud |
| Pengembangan ML | **Python + Google Colab** | Preprocessing, weak labeling, TF-IDF, SVM, cross-validation, dan evaluasi dilakukan terpisah |

**Python API tidak digunakan pada Fase 1.** Seluruh pemrosesan penelitian dilakukan terpisah di Google Colab menggunakan export CSV dari admin.

### Hosting MVP

```text
Mahasiswa / Admin
       ↓ HTTPS
Vercel
Next.js App
       ↓ HTTPS / Supabase Client
Supabase
PostgreSQL + Auth
       ↓ export CSV
Google Colab
Python + Analisis Sentimen
```

Next.js di-deploy ke Vercel, sedangkan database PostgreSQL dan Auth dikelola Supabase. Dengan pola ini tidak perlu menyewa satu VPS untuk menjalankan seluruh aplikasi.

### Fase 2 (Setelah Model Final — Di Luar Scope MVP)

| Komponen | Pilihan | Alasan |
|---|---|---|
| Model Serving | **Python API kecil** (FastAPI/Flask) | Memuat model SVM + TF-IDF vectorizer dan mengembalikan label sentimen |
| Hosting Model API | **Render/Railway/VPS** atau layanan Python sejenis | Runtime Python dipisahkan dari aplikasi Next.js |
| Komunikasi | **Next.js Server Action/API Route → Python API via HTTP** | Memisahkan aplikasi web dan inferensi ML |

### Catatan biaya hosting

Untuk tahap skripsi, arsitektur ini dapat dimulai dengan layanan gratis atau kuota gratis yang tersedia. Supabase saat ini menyediakan Free Plan dengan PostgreSQL 500 MB per project. Vercel juga menyediakan Hobby plan. Ketentuan penggunaan dan batas layanan dapat berubah sehingga perlu diperiksa kembali sebelum deployment production. Supabase Free Plan dapat melakukan pause pada project yang tidak aktif, sehingga hal ini perlu diperhatikan jika website harus selalu tersedia.

Detail arsitektur deployment dijelaskan pada **Dokumen Rancangan Teknis**.

## 19. MVP Scope

### Wajib dibuat

- [x] Landing page
- [x] Form ulasan
- [x] Input NIM
- [x] Pilihan industri
- [x] Pilihan periode
- [x] Bidang/divisi
- [x] Rating
- [x] Ulasan teks
- [x] Validasi
- [x] Penyimpanan database
- [x] Pencegahan duplikasi
- [x] Halaman sukses
- [x] Export data
- [x] Responsive mobile

### Tidak perlu untuk versi pertama

- [ ] Login mahasiswa
- [ ] Registrasi akun
- [ ] OTP
- [ ] Sistem rekomendasi personal
- [ ] ABSA
- [ ] Chatbot
- [ ] AI generatif
- [ ] Analisis sentimen real-time
- [ ] Sistem administrasi magang
- [ ] Notifikasi kompleks

Gold test set **tidak harus dianotasi melalui website publik**. Jika lebih sederhana, anotasi dapat dilakukan pada data hasil export menggunakan lembar kerja khusus, lalu hasil label manual dimasukkan kembali ke dataset penelitian.

---

## 20. Success Metrics

### Teknis

- Form dapat disubmit
- Data tersimpan dengan benar
- Duplicate combination dapat dicegah
- Export berhasil
- Website responsif

### Pengguna

- Mahasiswa dapat menyelesaikan form tanpa bantuan
- Waktu pengisian sekitar 3–5 menit
- Tidak terdapat pertanyaan yang membingungkan dalam uji coba

### Penelitian

Website mampu menghasilkan dataset dengan minimal informasi:

```text
NIM
Industri
Periode
Bidang
Rating
Ulasan
```

yang dapat diproses untuk penelitian analisis sentimen.

Dataset penelitian juga harus dapat memisahkan:

```text
Data Training
Gold Test Set
```

serta menyimpan label manual gold test set secara terstruktur.

---

## 21. Prioritas Development

Karena targetnya adalah **website sudah jadi sebelum Oktober**, urutannya:

```text
PHASE 1
Database
   ↓
PHASE 2
Form
   ↓
PHASE 3
Submit & Validation
   ↓
PHASE 4
Duplicate Checking
   ↓
PHASE 5
Admin + Export
   ↓
PHASE 6
Responsive UI
   ↓
PHASE 7
Testing
```

**Jangan mulai dari dashboard.**

Dashboard dapat dibuat setelah pipeline analisis sentimen menghasilkan data yang benar.

---

## 22. Definition of Done

Website dinyatakan **MVP selesai** apabila mahasiswa dapat melakukan proses berikut tanpa bantuan:

```text
Buka website
    ↓
Baca informasi
    ↓
Isi NIM
    ↓
Pilih industri
    ↓
Pilih periode
    ↓
Isi bidang
    ↓
Berikan rating
    ↓
Tulis pengalaman
    ↓
Submit
    ↓
Data masuk database
    ↓
Muncul konfirmasi berhasil
```

Mahasiswa yang ingin mengisi pengalaman berikutnya dapat kembali mengisi form selama **industri atau periode berbeda**.

---

## 22.1 Catatan Perubahan Spesifikasi & Tech Stack

- **Versi 1.6 (3 September 2026)**: Sinkronisasi tipe data `industry_id` ke UUID, penambahan mekanisme kurasi industri baru lewat kolom `custom_industry_name`, penambahan checkbox *Informed Consent* etika penelitian, proteksi anti-bot Cloudflare Turnstile, penyesuaian batas minimal teks ulasan menjadi 50 karakter demi kualitas TF-IDF, penegasan RLS pada Supabase (blokir SELECT publik pada ulasan mentah), serta penambahan panduan penanganan *class imbalance* (`class_weight='balanced'`), ambang batas leksikon, dan evaluasi Macro F1-Score.
- **Versi 1.5 (3 September 2026)**: Migrasi stack MVP dari Laravel + MySQL + Filament menjadi **Next.js + Supabase PostgreSQL + Supabase Auth + Tailwind CSS**, dengan Vercel sebagai hosting aplikasi. Perubahan ini tidak mengubah metodologi penelitian dan pipeline analisis sentimen.

## 23. Roadmap Setelah Website Selesai

### Fase 1 — Sekarang sampai September
**Bangun fondasi**

> Website + instrumen + proposal

### Fase 2 — Oktober
**Bangun dataset**

> Pengumpulan ulasan → cleaning → pemisahan data → anotasi gold test set → weak labeling data training

### Fase 3 — Setelah dataset cukup
**Bangun penelitian**

> TF-IDF → SVM → Stratified K-Fold Cross-Validation → evaluasi gold test set → analisis → ranking → dashboard

Dengan pembagian ini, kamu tidak perlu menunggu dataset terkumpul untuk mulai mengerjakan skripsi. Sambil website dibangun, Bab I, Bab II, rancangan Bab III, kajian penelitian terdahulu, pedoman anotasi, dan rancangan eksperimen dapat dicicil.
