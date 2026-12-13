# Personal Digital CV — Zahrotun Novia Milanida

Website **Personal Digital CV** milik **Zahrotun Novia Milanida**, mahasiswa **D4 Teknik Telekomunikasi — Politeknik Negeri Semarang**, dengan konsep *Dark Navy Futuristic + Glassmorphism + IT Animated Network Background*.

## Deskripsi Proyek

Website statis ini dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript** tanpa framework eksternal. Seluruh konten disusun berdasarkan data CV (profil, tujuan karir, bidang minat, pendidikan, kompetensi, pengalaman magang & PKL, pengalaman organisasi & kepanitiaan, proyek, sertifikasi & pelatihan, serta kontak).

## Tujuan Website

- Menyajikan profil akademik, pengalaman, proyek teknis, kompetensi, dan sertifikasi secara terstruktur dan mudah dibaca di desktop maupun smartphone.
- Menampilkan identitas visual bidang Teknik Telekomunikasi dan Jaringan Komputer melalui palet *dark navy*, kartu *glassmorphism*, aksen biru/cyan, serta latar belakang animasi jaringan.
- Siap dipublikasikan secara publik melalui **GitHub (Public)** dan **Vercel**.

## Teknologi yang Digunakan

- **HTML5** (struktur semantik, tautan *skip-to-content*, aksesibilitas ARIA, dan metadata dasar)
- **CSS3** (CSS Custom Properties, Flexbox, CSS Grid, *glassmorphism* `backdrop-filter`, animasi grid & scanline, serta desain responsif)
- **Vanilla JavaScript** (`<canvas>` animasi aliran kode biner/heksadesimal & topologi jaringan, `IntersectionObserver`, pengalih bahasa ID/EN, modal pratinjau, salin email ke clipboard, notifikasi toast, dan penanda navigasi aktif)
- **Google Fonts**: `Inter` dan `Space Grotesk`

## Fitur Website

- **IT Animated Background**: Lapisan grid bergerak, efek scanline halus, dan `<canvas id="network-canvas">` yang menampilkan aliran token jaringan/biner, simpul terhubung yang merespons kursor, paket data bergerak, serta berhenti otomatis saat tab tidak aktif (`visibilitychange`).
- **Sticky Glassmorphism Navbar**: Indikator bagian aktif otomatis saat scroll maupun klik, navigasi halus (*smooth scroll*), dan menu hamburger responsif pada layar kecil.
- **Dukungan Dwibahasa (ID / EN)**: Bahasa Indonesia sebagai bahasa utama dengan tombol pengalih bahasa Inggris (`ID` / `EN`) di navbar desktop dan mobile.
- **Bagian Lengkap Sesuai CV**:
  - **Home / Hero**: Badge `Digital CV`, lokasi `Semarang, Jawa Tengah`, foto profil, tombol `Download CV` dan `Lihat Proyek` (*View Projects*), serta informasi institusi dan program studi.
  - **About**: Ringkasan profil, tujuan karir, dan 6 bidang minat (*Computer Networking*, *Telecommunication Infrastructure*, *Fiber Optic Network Technology*, *Network Operations & Monitoring*, *Network Security & Automation*, serta *Cloud Networking & System Administration*).
  - **Education**: Politeknik Negeri Semarang (`D4 Teknik Telekomunikasi`, 2023–Sekarang) dan SMK NEGERI 1 REMBANG (`Teknik Komputer dan Jaringan`, 2020-2023).
  - **Skills**: `Jaringan & Telekomunikasi`, `Cloud, Enterprise & Sistem`, serta `Kolaborasi & Operasional`.
  - **Experience & Organization**: Magang di PT Telkom Akses Semarang (Divisi Service Area), Praktik Kerja Lapangan (bidang Teknisi Komputer), Himpunan Mahasiswa Elektro (Divisi Kewirausahaan dan Sponsorship), Panitia Sosialisasi Kampus (Bendahara 1), Panitia Acara Pengajian Masyarakat Elektro (Penanggung Jawab Sie Sponsorship), dan Panitia Acara Pekan Literasi (Penanggung Jawab Sie Konsumsi).
  - **Projects**: `Smart Parking Automation` dan `Antena Mikrostrip Array Frekuensi 2,3 GHz` lengkap dengan modal pratinjau foto dokumentasi.
  - **Certifications**: 4 daftar sertifikasi dan pelatihan (`Ruijie Certified Engineer (RCE) – Mastering Reyee Cloud Router`, `CCNA: Switching, Routing, and Wireless Essentials`, `CCNA: Enterprise Networking, Security, and Automation`, dan `Linux Unhatched`) dengan pratinjau modal dokumen.
  - **Contact**: Tautan **LinkedIn**, **WhatsApp**, dan **Email** (`zahrotunnovia@gmail.com`) beserta tombol salin alamat email dan notifikasi toast.
  - **Footer & Back to Top**: Tahun hak cipta otomatis dan tombol kembali ke atas.

## Struktur Folder

```text
personal-digital-cv-zahrotun-novia-milanida/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── antena.jpeg
│   │   ├── favicon.svg
│   │   ├── profile-placeholder.svg
│   │   ├── profile.jpeg
│   │   └── smart-parking.jpeg
│   ├── certificates/
│   │   ├── rce-reyee.jpg
│   │   ├── ccna-srwe.pdf
│   │   ├── ccna-ensa.pdf
│   │   └── linux-unhatched.pdf
│   └── documents/
│       └── CV-Zahrotun-Novia-Milanida.pdf
├── README.md
└── .gitignore
```

## Cara Memperbarui Aset

### 1. Mengganti Foto Profil
1. Simpan file foto profil baru di folder `assets/images/` (saat ini menggunakan `assets/images/profile.jpeg`).
2. Jika nama file berbeda, buka `index.html` lalu sesuaikan atribut `src` pada elemen `<img class="profile-card__img" src="assets/images/profile.jpeg" alt="Foto profil Zahrotun Novia Milanida">`.

### 2. Memperbarui File CV PDF
1. Simpan file PDF CV terbaru di `assets/documents/CV-Zahrotun-Novia-Milanida.pdf`.
2. Jika nama file berubah, sesuaikan properti `path` dan `downloadName` pada objek `CV_CONFIG` di `js/script.js`:
   ```js
   const CV_CONFIG = {
     available: true,
     path: 'assets/documents/CV-Zahrotun-Novia-Milanida.pdf',
     downloadName: 'CV-Zahrotun-Novia-Milanida.pdf',
   };
   ```

### 3. Memperbarui File Sertifikat
1. Simpan file sertifikat (PDF, JPG, atau PNG) ke folder `assets/certificates/`.
2. Sesuaikan pemetaan path pada objek `CERTIFICATE_FILES` di `js/script.js` (isi `null` jika file belum tersedia):
   ```js
   const CERTIFICATE_FILES = {
     'rce-reyee': 'assets/certificates/rce-reyee.jpg',
     'ccna-srwe': 'assets/certificates/ccna-srwe.pdf',
     'ccna-ensa': 'assets/certificates/ccna-ensa.pdf',
     'linux-unhatched': 'assets/certificates/linux-unhatched.pdf',
   };
   ```

## Cara Menjalankan Website Secara Lokal

Jalankan salah satu opsi berikut dari dalam folder proyek:

- **Python 3**:
  ```bash
  python -m http.server 8000
  ```
  Lalu buka `http://localhost:8000` di browser.

- **VS Code Live Server**:
  Klik kanan pada `index.html` lalu pilih **Open with Live Server**.

- **Node.js (`npx serve`)**:
  ```bash
  npx serve .
  ```

## Cara Mengunggah ke GitHub Public

1. Pastikan Git sudah terpasang di komputer.
2. Buat repository baru bernama `personal-digital-cv-zahrotun-novia-milanida` dengan visibilitas **Public** di GitHub.
3. Jalankan perintah berikut satu per satu di terminal dalam folder proyek:
   ```bash
   git init
   git add .
   git commit -m "Initial Personal Digital CV"
   git branch -M main
   git remote add origin [https://github.com/USERNAME/personal-digital-cv-zahrotun-novia-milanida.git](https://github.com/USERNAME/personal-digital-cv-zahrotun-novia-milanida.git)
   git push -u origin main
   ```
   Ganti `USERNAME` dengan username GitHub masing-masing.

## Cara Deployment Menggunakan Vercel

1. Masuk ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
2. Pilih **Add New** → **Project**.
3. Pilih repository `personal-digital-cv-zahrotun-novia-milanida`.
4. Pada pengaturan proyek, gunakan konfigurasi statis tanpa framework (**Framework Preset**: `Other`, **Build Command**: kosong, **Output Directory**: `./`).
5. Klik **Deploy** dan tunggu hingga URL publik `.vercel.app` aktif.