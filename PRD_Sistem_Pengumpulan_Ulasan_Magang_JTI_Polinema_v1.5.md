# Product Requirements Document (PRD)
## Sistem Pengumpulan Ulasan Pengalaman Magang Mahasiswa JTI Polinema

**Versi:** 1.5 (SVM saja, label dari rating kepuasan mahasiswa secara implisit)  
**Tanggal revisi:** 14 Oktober 2026  
**Status:** Draft, menunggu persetujuan dosen pembimbing  
**Catatan:** Dokumen ini adalah revisi dari v1.4. Versi v1.3 (Lexicon + SVM + gold test set) dan v1.4 (self-label eksplisit) tetap disimpan terpisah. Perubahan utama v1.5: mahasiswa tidak diminta melabeli sentimen, melainkan memberi rating kepuasan yang diperlakukan sebagai proksi label sentimen pada tahap analisis.  
**Target MVP:** September 2026  
**Mulai pengumpulan dataset:** Pertengahan Oktober 2026

---

## 1. Ringkasan Produk

Sistem merupakan website sederhana yang digunakan untuk mengumpulkan **ulasan dan pengalaman mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang setelah melaksanakan kegiatan magang di industri**.

Data yang dikumpulkan akan menjadi dataset penelitian untuk **analisis sentimen ulasan mahasiswa terhadap industri magang**.

Website tidak ditujukan untuk menjadi sistem administrasi magang. Oleh karena itu, proses pengisian harus singkat, sederhana, dan nyaman bagi mahasiswa.

Data yang terkumpul nantinya akan digunakan untuk proses:

> **Data Ulasan + Rating Kepuasan Mahasiswa (1–3) sebagai Label Kelas → Preprocessing → TF-IDF → SVM + Stratified K-Fold Cross-Validation → Evaluasi (Accuracy, Precision, Recall, F1) → Validasi Kualitas Label dengan Anotasi Independen (sampel kecil) → Analisis Hasil → Dashboard**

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

**Type:** Dropdown

**Required:** Ya

Mahasiswa memilih industri dari daftar.

Tujuannya agar nama industri konsisten.

Contoh:

```text
Pilih industri
├── PT A
├── PT B
├── PT C
├── ...
└── Lainnya
```

Jika diperlukan, pilihan **"Lainnya"** dapat menyediakan input nama industri.

---

#### Lokasi/Cabang (usulan, opsional)

**Type:** Text input atau dropdown

**Required:** Tidak (wajib hanya untuk perusahaan yang memiliki banyak cabang)

Diusulkan atas masukan dosen pembimbing agar sentimen dapat dilihat pada cabang yang benar-benar merepresentasikan tempat magang mahasiswa. **Belum ada pada UI saat ini**; sebaiknya ditambahkan sebelum data terkumpul banyak, karena menambah field belakangan membuat data lama kosong.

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

> **Catatan implementasi:** pada UI yang sudah dibangun, periode ditampilkan sebagai rentang bulan dan tahun (contoh: *Januari - Juni 2025*). Format ini dapat dipakai selama nilainya konsisten, karena menjadi bagian dari constraint unik `nim + industry_id + period`.

---

#### Bidang/Divisi

**Type:** Text input atau dropdown

**Required:** Ya

Contoh:

- Software Development
- IT Support
- Data
- Network
- Administration
- Marketing
- Lainnya

---

## 9. Rating Kepuasan Pengalaman Magang

### Pertanyaan

> **Seberapa puas kamu dengan pengalaman magangmu di industri ini?**

**Type:** Rating 1–3 (bintang)

```text
☆ ☆ ☆
Kurang memuaskan   Cukup / biasa saja   Memuaskan
```

| Nilai | Label tampilan di formulir | Pemetaan kelas (hanya di tahap analisis) |
|---:|---|---|
| 1 | Kurang memuaskan | Negatif |
| 2 | Cukup / biasa saja | Netral |
| 3 | Memuaskan | Positif |

**Pelabelan implisit:** mahasiswa **tidak diminta melabeli sentimen**. Kata "sentimen", "positif", dan "negatif" tidak muncul di formulir. Mahasiswa hanya menilai kepuasan atas pengalamannya. Pada tahap analisis, nilai ini diperlakukan sebagai **proksi label sentimen yang berasal dari penulis ulasan sendiri**, dan dipakai sebagai label kelas untuk melatih dan mengevaluasi model. Pemetaan 1→negatif, 2→netral, 3→positif dilakukan di analisis, bukan di web.

**Penting untuk UI:** setiap bintang diberi **label teks** agar tidak salah tafsir. Rating ini menggantikan rating 1–5 pada versi sebelumnya (satu isian saja, tidak ada pelabelan terpisah).

**Persetujuan dan transparansi:** implisit tidak berarti menyembunyikan tujuan. Halaman informasi dan persetujuan tetap menyatakan bahwa ulasan dan penilaian dipakai untuk penelitian analisis ulasan pengalaman magang. Yang tidak dilakukan hanyalah meminta mahasiswa memikirkan atau memberi label sentimen.

**Pernyataan kejujuran:** checkbox umum *"Saya mengisi ulasan dan penilaian ini sesuai pengalaman pribadi saya"* dipertahankan sebagai upaya menjaga kualitas data.

---

## 10. Ulasan Pengalaman

Ini adalah **field terpenting dalam sistem**.

### Pertanyaan

> **Ceritakan pengalamanmu selama magang di industri tersebut.**

**Type:** Long text / textarea

**Required:** Ya

### Helper text

> Tidak perlu formal. Ceritakan pengalamanmu dengan bahasamu sendiri. Pengalaman yang menyenangkan maupun kurang menyenangkan sama-sama berharga.

Contoh placeholder:

> "Ceritakan bagaimana pengalamanmu selama magang, seperti lingkungan kerja, kegiatan yang dilakukan, pembimbing, atau hal lain yang menurutmu berkesan..."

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
| NIM | Ya | Format NIM |
| Industri | Ya | Harus dipilih |
| Periode | Ya | Harus dipilih |
| Bidang/Divisi | Ya | Tidak kosong |
| Rating kepuasan | Ya | 1–3 (kurang memuaskan, cukup, memuaskan) |
| Ulasan | Ya | Minimal 50 karakter (sesuai UI) |
| Pernyataan kejujuran | Ya | Checkbox harus dicentang |

Untuk ulasan, dapat diberikan batas minimal karakter agar mahasiswa tidak hanya mengisi:

> "Bagus."

UI yang dibangun memakai minimal **50 karakter**. Angka tersebut masih dapat disesuaikan setelah uji coba.

---

## 14. Database

Struktur MVP sederhana:

### `internship_reviews`

| Field | Tipe konseptual | Keterangan |
|---|---|---|
| id | integer | Primary key |
| nim | varchar | Identifier internal mahasiswa (tidak ditampilkan publik) |
| industry_id | integer | Industri |
| branch | nullable varchar | Lokasi/cabang (usulan, opsional) |
| period | varchar | Periode magang |
| division | varchar | Bidang/divisi |
| satisfaction_rating | integer | Rating kepuasan mahasiswa: 1 = kurang memuaskan, 2 = cukup, 3 = memuaskan (dipetakan ke negatif/netral/positif saat analisis) |
| review | text | Ulasan |
| is_validation_sample | boolean | Penanda apakah ulasan masuk sampel validasi label (default false) |
| independent_label | nullable varchar | Label dari anotator independen: positif/netral/negatif (hanya terisi pada sampel validasi) |
| predicted_sentiment | nullable varchar | Hasil prediksi model SVM (hanya aktif pada fase lanjutan setelah model final) |
| predicted_at | nullable datetime | Waktu prediksi otomatis dilakukan |
| created_at | datetime | Waktu pengisian |

### Catatan tentang kolom penelitian

- `satisfaction_rating` terisi untuk **seluruh data** saat mahasiswa mengirim ulasan. Kolom ini menggantikan kolom `rating` (1–5) pada v1.3 dan kolom `self_label` pada v1.4.
- `is_validation_sample` dan `independent_label` dipakai untuk **sampel kecil (sekitar 30–50 ulasan)** yang dilabeli ulang oleh anotator independen guna mengukur kesesuaian antara rating kepuasan dan isi teks.
- `predicted_sentiment` dan `predicted_at` disiapkan sejak awal tetapi **tetap NULL** selama pengumpulan data, agar tidak perlu migrasi skema besar saat model diintegrasikan.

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

Admin nantinya juga dapat mengelola penanda sampel validasi dan label anotator independen apabila proses anotasi dilakukan melalui sistem.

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

Ranking bersifat **deskriptif** (gambaran data yang terkumpul), bukan penilaian pasti dan tidak divalidasi terhadap ground truth. Metode yang dipakai adalah perbandingan proporsi sederhana (statistik deskriptif), tanpa rumus berparameter bebas.

**Aturan perankingan:**

1. Hanya industri dengan ulasan ≥ ambang batas (lihat bagian berikutnya) yang masuk ranking utama.
2. Urutkan menurut **persentase ulasan positif** (hasil prediksi SVM) dari tertinggi ke terendah.
3. Jika persentase positif sama: (a) persentase negatif yang lebih rendah berada di atas; (b) jika masih sama, jumlah ulasan (n) yang lebih besar berada di atas.
4. Setiap industri diberi **status** agar ulasan negatif dan netral tetap terlihat:
   - **Dominan positif**: ulasan positif lebih banyak daripada negatif dan netral digabung.
   - **Beragam**: tidak ada kelas yang menjadi mayoritas.
   - **Perlu perhatian**: ulasan negatif lebih banyak daripada positif.
5. Selalu ditampilkan: jumlah ulasan (n), persentase tiga kelas, serta alasan dominan (kata dominan dan contoh ulasan representatif).
6. Sebagai pembanding, ranking dari prediksi model dapat disandingkan dengan ranking dari rating kepuasan asli (misal dengan korelasi Spearman).

Contoh tampilan:

| Peringkat | Industri | n | Positif | Netral | Negatif | Status |
|---|---|---|---|---|---|---|
| 1 | Industri A | 10 | 80% | 10% | 10% | Dominan positif |
| 2 | Industri B | 6 | 67% | 0% | 33% | Dominan positif |
| 3 | Industri C | 8 | 38% | 12% | 50% | Perlu perhatian |

**Keterbatasan:** pada jumlah ulasan yang kecil, persentase tidak stabil (misal 3/3 positif = 100%). Karena itu n selalu ditampilkan di samping ranking. Jika dibutuhkan dasar statistik yang lebih kuat, perhitungan skor dapat diganti dengan batas bawah interval Wilson untuk proporsi positif (Wilson, 1927; Brown et al., 2001) tanpa mengubah desain tampilan. Detail sitasi perlu diverifikasi langsung ke sumber sebelum dipakai.

### Ambang Batas Tampilan Ranking

Industri/perusahaan hanya ditampilkan pada ranking utama apabila memiliki **minimal 3 ulasan** (nilai awal; dapat disesuaikan setelah melihat distribusi jumlah ulasan per industri pada dataset yang terkumpul). Alasan: agar persentase tidak didominasi oleh satu ulasan.

Industri dengan jumlah ulasan di bawah ambang batas tersebut tetap dapat ditampilkan pada dashboard (misal pada daftar terpisah "Data Terbatas"), namun disertai catatan/disclaimer bahwa hasil sentimen belum sepenuhnya merepresentasikan kondisi sebenarnya.

Contoh tampilan:

```text
⚠️ PT Karya Mandiri — Data terbatas (2 ulasan)
Hasil sentimen mungkin belum sepenuhnya merepresentasikan 
pengalaman keseluruhan mahasiswa di industri ini.
```

Tujuan aturan ini adalah mencegah kesimpulan yang menyesatkan dari sampel data yang terlalu kecil (misal "100% positif" yang berasal dari hanya 1-2 ulasan).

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

### Algoritma

> **Support Vector Machine (SVM) dengan fitur TF-IDF**

Penelitian ini menggunakan **satu algoritma utama**. Lexicon tidak digunakan sebagai pelabel maupun pembanding pada varian ini, karena label kelas sudah tersedia dari rating kepuasan mahasiswa.

### Pipeline penelitian

```text
Data Ulasan + Rating Kepuasan (1–3)
     ↓
Cleaning → Case Folding → Normalisasi → Tokenisasi
     ↓
Stratified K-Fold Cross-Validation
(di setiap fold: TF-IDF di-fit hanya pada data training fold,
 lalu SVM dilatih dan diuji pada fold uji)
     ↓
Accuracy, Precision, Recall, F1-Score
(rata-rata dan simpangan baku antar fold)
     ↓
Validasi Kualitas Label
(anotator independen pada sampel kecil + Cohen's Kappa antara rating kepuasan dan teks)
     ↓
Analisis Hasil
     ↓
Dashboard
```

### 17.1 Label Kelas (Rating Kepuasan sebagai Proksi Sentimen)

Label kelas berasal dari rating kepuasan 1–3 yang diberikan mahasiswa saat mengirim ulasan, dipetakan pada tahap analisis (1 = negatif, 2 = netral, 3 = positif). Mahasiswa tidak mengetahui bahwa rating tersebut dipakai sebagai label sentimen (pelabelan implisit), tetapi tujuan penelitian tetap diinformasikan pada halaman persetujuan.

Label ini adalah **penilaian kepuasan penulis ulasan terhadap pengalamannya**, yang dipakai sebagai **proksi** sentimen teks. Klaim hasil penelitian harus ditulis sesuai hal tersebut: model memprediksi sentimen **sebagaimana tercermin dari rating kepuasan penulis ulasan**, bukan sentimen yang "objektif". Karena mahasiswa tidak sadar rating itu dipakai sebagai label, ketidaksesuaian rating dan teks lebih mungkin terjadi, sehingga validasi pada 17.2 menjadi penting.

### 17.2 Validasi Kualitas Label

Karena rating kepuasan dapat tidak selaras dengan isi teks (misalnya pemilihan bintang yang asal-asalan atau ulasan bernada campuran), kualitasnya perlu dilaporkan:

1. Ambil sampel acak bertingkat (stratified) sekitar **30–50 ulasan**.
2. Seorang anotator independen (idealnya dua) melabeli teks ulasan **tanpa melihat rating kepuasan**, mengikuti pedoman anotasi.
3. Hitung tingkat kesepakatan rating kepuasan (setelah dipetakan) vs label independen: persentase kecocokan dan **Cohen's Kappa**.
4. Tentukan sebelum eksperimen bagaimana hasilnya ditafsirkan (misalnya ambang kesepakatan yang dianggap memadai), lalu cantumkan di metodologi.
5. Jika kesepakatan rendah, laporkan sebagai temuan dan keterbatasan (potensi *self-report bias*), dan pertimbangkan koreksi label pada sampel yang tidak cocok.

Pedoman anotasi tertulis disiapkan terpisah (*Pedoman Anotasi Sentimen Ulasan Magang*).

### 17.3 Prapemrosesan

Cleaning, case folding, normalisasi (kata informal/slang), dan tokenisasi. Semua langkah ini diterapkan dengan fungsi yang sama pada seluruh data.

### 17.4 TF-IDF

**TF-IDF di-fit hanya pada data training di setiap fold**, lalu data uji fold tersebut hanya di-*transform*. Hal ini dijaga dengan membungkus TF-IDF dan SVM dalam satu `Pipeline` sehingga tidak terjadi kebocoran data (*data leakage*).

### 17.5 SVM dan Validasi

- Evaluasi memakai **Stratified K-Fold Cross-Validation** karena data terbatas (target 100–400 ulasan). Dengan data kecil, satu kali pembagian latih-uji menghasilkan angka yang tidak stabil.
- Jumlah fold disesuaikan dengan jumlah sampel kelas minoritas. **5-fold** menjadi pilihan awal; jika kelas minoritas terlalu sedikit, jumlah fold diturunkan.
- Penyetelan hiperparameter (misalnya parameter C) dilakukan **di dalam** data training fold (nested cross-validation), bukan pada fold uji, agar estimasi performa tidak terlalu optimis.
- **Ketimpangan kelas:** mahasiswa cenderung memberi ulasan positif. Distribusi kelas dicek sejak awal; gunakan `class_weight='balanced'` bila perlu dan jadikan **macro-F1** sebagai metrik pendamping accuracy.
- Bila jumlah data akhir cukup besar (misalnya mendekati atau lebih dari 400), dapat ditambahkan satu *held-out test set* (sekitar 20%) yang tidak dipakai selama tuning.

### 17.6 Evaluasi

Metrik utama: Accuracy, Precision, Recall, F1-Score (per kelas dan macro), dilaporkan sebagai **rata-rata ± simpangan baku antar fold**. Confusion matrix digunakan sebagai analisis tambahan untuk melihat pola kesalahan antar kelas (terutama kelas netral).

### 17.7 Keterbatasan yang Dinyatakan

- Label berasal dari rating kepuasan penulis ulasan (proksi sentimen, diberikan secara implisit) dan bukan dari penilaian pihak ketiga; kualitasnya diukur hanya pada sampel kecil.
- Jumlah data terbatas sehingga estimasi performa memiliki variasi yang cukup besar.
- Ulasan hanya mencerminkan mahasiswa yang bersedia mengisi (kemungkinan *self-selection bias*).

### 17.8 Integrasi Model (Fase Lanjutan, Bukan MVP)

Selama Fase 1 (MVP), website **tidak melakukan prediksi sentimen otomatis**. Seluruh pelatihan dan evaluasi dilakukan terpisah (di Google Colab) menggunakan data yang di-export dari admin panel.

Setelah model dinyatakan layak, model dapat diintegrasikan melalui layanan API terpisah. Hal ini **bukan bagian dari scope MVP**.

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

### Security

Minimal:

- validasi input
- sanitasi input
- proteksi SQL injection
- HTTPS jika sudah production
- NIM tidak ditampilkan secara publik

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
| Backend + Frontend | **Laravel** | Scaffolding cepat, validasi bawaan kuat, migration memudahkan pembuatan skema database, cocok untuk timeline pengembangan yang singkat |
| Database | **MySQL** | Cukup untuk skala data ratusan-ribuan baris, mudah di-deploy di hosting mana pun |
| Admin Panel | Laravel + package admin (misal **Filament**) | Mempercepat pembuatan panel admin (lihat, filter, export data) tanpa membangun dari nol |

**Python API tidak digunakan pada Fase 1.** Seluruh pemrosesan data penelitian (preprocessing, TF-IDF, SVM, evaluasi) dilakukan **terpisah di Google Colab**, menggunakan data hasil export CSV dari admin panel. Tidak ada kebutuhan fungsional pada MVP yang mengharuskan backend Python berjalan bersamaan dengan website.

### Fase 2 (Setelah Model Final — Di Luar Scope MVP)

| Komponen | Pilihan | Alasan |
|---|---|---|
| Model Serving | **Python API kecil** (Flask/FastAPI) | Memuat model SVM + TF-IDF vectorizer yang sudah disimpan (`.pkl`), menerima teks ulasan, mengembalikan label sentimen |
| Komunikasi | Laravel memanggil Python API via **HTTP request** saat ulasan baru disimpan | Menjaga pemisahan tanggung jawab (Laravel untuk data & UI, Python untuk inferensi ML) tanpa menyatukan dua runtime dalam satu aplikasi |

Detail arsitektur Fase 2 dijelaskan lebih lanjut pada **Dokumen Rancangan Teknis**.

---

## 19. MVP Scope

### Wajib dibuat

- [x] Landing page
- [x] Form ulasan
- [x] Input NIM
- [x] Pilihan industri
- [x] Pilihan periode
- [x] Bidang/divisi
- [x] Rating kepuasan 1–3 (dengan label teks, tanpa istilah sentimen)
- [x] Pernyataan kejujuran (checkbox)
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

Anotasi independen untuk sampel validasi label **tidak harus dilakukan melalui website**. Anotasi dapat dilakukan pada data hasil export menggunakan lembar kerja khusus, lalu hasilnya dimasukkan kembali ke dataset penelitian.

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
Rating kepuasan (1–3)
Ulasan
```

yang dapat diproses untuk penelitian analisis sentimen.

Dataset penelitian juga harus dapat menandai **sampel validasi label** dan menyimpan label anotator independen secara terstruktur.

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
Berikan rating kepuasan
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

## 23. Roadmap Setelah Website Selesai

### Fase 1 — Sekarang sampai September
**Bangun fondasi**

> Website + instrumen + proposal

### Fase 2 — Oktober
**Bangun dataset**

> Pengumpulan ulasan (dengan rating kepuasan) → pengecekan distribusi kelas → pemilihan sampel validasi → anotasi independen

### Fase 3 — Setelah dataset cukup
**Bangun penelitian**

> Preprocessing → TF-IDF → SVM → Stratified K-Fold Cross-Validation → validasi kualitas label (Cohen's Kappa) → analisis → ranking → dashboard

Dengan pembagian ini, kamu tidak perlu menunggu dataset terkumpul untuk mulai mengerjakan skripsi. Sambil website dibangun, Bab I, Bab II, rancangan Bab III, kajian penelitian terdahulu, pedoman anotasi, dan rancangan eksperimen dapat dicicil.
