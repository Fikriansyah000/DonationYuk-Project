# 🎗️ Web-Donation: Platform Donasi & Kemanusiaan Modern

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7.8-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Neon Database](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=for-the-badge&logo=neon)](https://neon.tech/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Midtrans](https://img.shields.io/badge/Payment-Midtrans-003B9F?style=for-the-badge)](https://midtrans.com/)
[![Framer Motion](https://img.shields.io/badge/Animations-Framer_Motion-F024B6?style=for-the-badge&logo=framer-motion)](https://www.framer.com/motion/)

**Web-Donation** adalah platform berbasis web modern yang dirancang untuk menjembatani para donatur dengan yayasan kemanusiaan secara transparan, aman, dan interaktif. Aplikasi ini dibangun menggunakan teknologi mutakhir seperti **Next.js (App Router)**, **Prisma ORM**, **Neon Serverless PostgreSQL**, dan diintegrasikan langsung dengan **Midtrans Payment Gateway** untuk memproses pembayaran secara *real-time*.

---

## 🌟 Fitur Utama

### 1. 💳 Donasi Uang (Sistem Pembayaran Otomatis)
*   **Integrasi Midtrans (Snap API)**: Mendukung berbagai metode pembayaran instan seperti GoPay, ShopeePay, QRIS, Bank Transfer (VA), dan Kartu Kredit.
*   **Webhooks & Status Real-time**: Pembayaran dikonfirmasi secara otomatis dari sistem Midtrans ke basis data melalui *Secure Webhook API*. Donatur mendapatkan umpan balik langsung (Success/Pending/Failed).
*   **Keamanan Transaksi**: Menggunakan enkripsi dan tokenisasi Snap Token untuk menjamin keamanan dana donasi.

### 2. 📦 Donasi Barang
*   **Formulir Spesifik**: Mengakomodasi donatur yang ingin mendonasikan barang fisik (pakaian layak pakai, logistik, obat-obatan, dll.) beserta jumlah dan deskripsinya.
*   **Metode Pengiriman**: Pilihan fleksibel untuk mengirim barang secara mandiri (`KIRIM_MANDIRI`) atau dijemput oleh armada yayasan (`JEMPUT_YAYASAN`).

### 3. 📊 Laporan Donasi Transparan
*   **Grafik & Statistik Real-time**: Menampilkan total akumulasi donasi yang berhasil dihimpun secara interaktif.
*   **Log Donatur Terbaru**: Menampilkan daftar nama donatur sukses terbaru sebagai wujud akuntabilitas yayasan.
*   **Unduh Bukti Donasi**: Sistem invoice otomatis yang diterbitkan setelah transaksi dikonfirmasi sukses.

### 4. 🆘 Permohonan Bantuan Kemanusiaan
*   **Pengajuan Terarah**: Halaman pengajuan darurat bagi masyarakat yang membutuhkan bantuan di wilayah kerja utama: **Subang, Purwakarta, dan Karawang**.
*   **Alur Server Action**: Data dikirim dan diproses dengan aman menggunakan *Next.js Server Actions* langsung ke Neon PostgreSQL database.

### 5. 📰 Portal Berita & Kegiatan
*   **Berita Dinamis**: Menampilkan artikel edukatif, dokumentasi penyaluran donasi, dan kisah inspiratif kegiatan sosial secara menarik.

### 6. 🎨 UI/UX Premium & Estetis
*   **Responsive Layout**: Desain ultra-modern yang ramah untuk perangkat mobile, tablet, maupun desktop.
*   **Smooth Animations**: Transisi antarmuka, *hover effects*, dan transisi gambar slider beranimasi tinggi menggunakan **Framer Motion** dan **Tailwind CSS v4**.

---

## 🛠️ Tech Stack & Dependensi

Platform ini memprioritaskan performa tinggi, keamanan, serta kemudahan pengembangan dengan susunan teknologi berikut:

*   **Framework Utama**: [Next.js v16.2.6 (React 19)](https://nextjs.org/) dengan App Router.
*   **ORM / Database**: [Prisma v7.8.0](https://prisma.io) & [Neon Database serverless PostgreSQL pooler](https://neon.tech/).
*   **Sistem Animasi**: [Framer Motion v12.39](https://framer.com/motion) untuk pengalaman mikro-interaksi yang hidup.
*   **CSS / Penataan Gaya**: [Tailwind CSS v4](https://tailwindcss.com/) dengan arsitektur utility-first yang super cepat.
*   **Ikonografi**: [Lucide React](https://lucide.dev/) untuk pustaka ikon yang seragam dan modern.
*   **Gerbang Pembayaran**: [Midtrans Client SDK](https://midtrans.com/) untuk komunikasi API transaksi keuangan yang andal.

---

## 📂 Struktur Direktori

```bash
Web-Donation/
├── prisma/
│   └── schema.prisma        # Definisi database model (Donation, AidRequest, News)
├── public/                  # Aset statis (gambar slider, logo, ikon)
├── src/
│   ├── app/                 # Routing Next.js (App Router)
│   │   ├── api/             # API Endpoints (Midtrans Checkout, Webhook, Success)
│   │   │   ├── aid-request/ # Handler untuk pengajuan bantuan
│   │   │   ├── donation/    # Endpoint pembayaran
│   │   │   └── midtrans/    # Webhook penerima notifikasi transaksi dari Midtrans
│   │   ├── berita/          # Halaman Berita & Kegiatan
│   │   ├── donasi/          # Halaman Formulir Donasi (Uang, Barang, Invoice)
│   │   ├── hubungi-kami/    # Formulir Kontak & Permohonan Bantuan
│   │   ├── laporan/         # Halaman Laporan & Statistik Penerimaan Dana
│   │   ├── tentang-kami/    # Profil Yayasan & Visi Misi
│   │   ├── layout.tsx       # Root layout aplikasi (Navbar, Footer, Providers)
│   │   ├── page.tsx         # Landing page (Beranda)
│   │   └── actions.ts       # Server Actions untuk operasi data aman
│   ├── components/          # Komponen UI modular
│   │   ├── home/            # Slider banner Hero & Konten Dashboard Utama
│   │   └── layout/          # Global Navbar & Footer
│   ├── lib/                 # Utilitas global (Inisialisasi Prisma Client)
│   └── types/               # Type definitions untuk TypeScript
├── .env                     # Variabel Lingkungan / API Keys (Sensitif)
├── next.config.ts           # Konfigurasi Next.js
├── package.json             # Manajer paket & skrip jalankan proyek
└── tsconfig.json            # Konfigurasi TypeScript
```

---

## 🗄️ Model Database (Prisma Schema)

Aplikasi memiliki skema database PostgreSQL yang dioptimalkan untuk performa tinggi:

### 1. `Donation`
Menyimpan riwayat donasi uang maupun barang.
```prisma
model Donation {
  id              String   @id @default(uuid())
  orderId         String   @unique             // ID Unik referensi Midtrans
  donatorName     String
  donatorEmail    String
  donatorPhone    String?
  address         String?
  amount          Int?                         // Nominal Rupiah bulat
  donationType    String                       // "UANG", "BARANG", "QRIS"
  itemName        String?                      // Spesifik donasi barang
  itemQuantity    Int?
  deliveryMethod  String?                      // "KIRIM_MANDIRI" / "JEMPUT_YAYASAN"
  status          String   @default("PENDING") // PENDING, SUCCESS, FAILED
  paymentType     String?                      // Metode bayar dari Midtrans
  snapToken       String?                      // Token transaksi Midtrans
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

### 2. `AidRequest`
Menampung keluhan dan pengajuan bantuan kemanusiaan darurat.
```prisma
model AidRequest {
  id          String   @id @default(uuid())
  name        String
  email       String
  date        DateTime
  city        String   // Subang, Purwakarta, Karawang
  phone       String
  message     String   @db.Text
  createdAt   DateTime @default(now())
}
```

---

## 🚀 Panduan Memulai (Getting Started)

Ikuti langkah-langkah berikut untuk menjalankan proyek di komputer lokal Anda:

### 1. Prasyarat (Prerequisites)
Pastikan Anda sudah menginstal aplikasi berikut pada komputer Anda:
*   [Node.js](https://nodejs.org/) (Direkomendasikan Versi LTS terbaru)
*   [NPM](https://www.npmjs.com/) atau Yarn/PNPM/Bun

### 2. Kloning Repositori
```bash
git clone https://github.com/username/Web-Donation.git
cd Web-Donation
```

### 3. Instalasi Dependensi
Jalankan perintah berikut untuk mengunduh seluruh pustaka yang diperlukan:
```bash
npm install
```

### 4. Konfigurasi Environment Variables (`.env`)
Buat berkas `.env` baru pada root direktori proyek, lalu salin kode di bawah ini dan sesuaikan dengan API Keys Anda:
```env
# URL Koneksi PostgreSQL (Neon Database)
DATABASE_URL="postgresql://username:password@ep-host.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# Konfigurasi Midtrans Payment Gateway (Sandbox Mode)
MIDTRANS_SERVER_KEY="SB-Mid-server-xxxxxxxxxxxxxxxxx"
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="SB-Mid-client-xxxxxxxxxxxxxxxxx"
```

### 5. Sinkronisasi Database (Prisma Migrations)
Terapkan skema database ke layanan database Neon Anda menggunakan Prisma CLI:
```bash
npx prisma db push
```
*Atau buat client prisma lokal baru:*
```bash
npx prisma generate
```

### 6. Menjalankan Server Pengembangan (Local Dev Server)
Jalankan perintah berikut untuk memulai server lokal:
```bash
npm run dev
```
Setelah berjalan, buka peramban Anda dan kunjungi tautan:
🔗 [**http://localhost:3000**](http://localhost:3000)

---

## 🔗 Integrasi Webhook Midtrans di Lokal (Local Testing)
Untuk memproses konfirmasi pembayaran otomatis saat menguji coba aplikasi secara lokal, server Midtrans perlu mengirim sinyal HTTP ke localhost Anda. Anda dapat menggunakan alat bantu port-forwarding seperti **Ngrok** atau **Localtunnel**:

1.  Jalankan ngrok pada port 3000:
    ```bash
    ngrok http 3000
    ```
2.  Salin URL publik yang dihasilkan oleh ngrok (misalnya: `https://abcd-123.ngrok-free.app`).
3.  Buka **Dashboard Midtrans Sandbox** > **Settings** > **Configuration**.
4.  Masukkan URL webhook berikut ke dalam kolom **Payment Notification URL**:
    ```text
    https://abcd-123.ngrok-free.app/api/midtrans/webhook
    ```
5.  Simpan konfigurasi. Sekarang status donasi uang Anda akan diperbarui menjadi `SUCCESS` secara otomatis saat pembayaran simulasi diselesaikan.

---

## 🔒 Lisensi & Hak Cipta
Aplikasi ini dikembangkan untuk tujuan pengembangan diri dan bersifat open-source. Silakan sesuaikan dan kembangkan lebih lanjut demi kemaslahatan kemanusiaan yang lebih luas. 

Dibuat dengan penuh rasa peduli 💖 oleh **Fikriansyah**.
