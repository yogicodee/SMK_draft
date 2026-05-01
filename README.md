# SMK Blitar Information Portal

Website resmi SMK Blitar untuk memberikan informasi lengkap mengenai profil sekolah, jurusan, kegiatan ekstrakurikuler, dan berita terkini. Aplikasi ini dibangun dengan arsitektur full-stack modern yang mengedepankan performa, estetika (clean design), dan kualitas kode (clean code).

## 🚀 Fitur Utama

- **Dashboard Informasi Dinamis**: Menampilkan data statistik sekolah, jurusan, dan ekstrakurikuler secara real-time dari API.
- **Manajemen Jurusan (Majors)**: Informasi mendalam mengenai program keahlian seperti RPL, TKJ, TKR, dan Multimedia.
- **Katalog Ekstrakurikuler**: Daftar lengkap kegiatan luar jam sekolah untuk pengembangan minat dan bakat siswa.
- **Portal Berita & Prestasi**: Update terkini mengenai pencapaian siswa dan agenda sekolah.
- **Responsive & Modern UI**: Desain yang dioptimalkan untuk perangkat mobile maupun desktop dengan animasi halus menggunakan `motion`.
- **Integrasi Mitra Industri**: Menampilkan kolaborasi sekolah dengan dunia usaha dan industri (DUDI).

## 🛠️ Tech Stack

### Frontend
- **React 19 & TypeScript**: Framework utama untuk antarmuka pengguna yang reaktif.
- **Vite**: Build tool super cepat untuk pengembangan frontend.
- **Tailwind CSS**: Framework CSS utility-first untuk desain custom yang elegan.
- **Motion (framer-motion)**: Library untuk animasi transisi dan interaksi yang fluid.
- **Lucide React**: Set ikon bergaya modern dan konsisten.

### Backend
- **Express.js (Node.js)**: Server API untuk menyediakan data secara dinamis.
- **Clean Architecture Pattern**: Pemisahan logika antara Routes, Controllers, dan Services untuk kemudahan maintenance.
- **TSX**: Runner untuk menjalankan TypeScript secara langsung di server.

## 📂 Struktur Proyek

```text
├── server.ts                 # Entry point server Express & Vite Middleware
├── src/
│   ├── server/               # Backend Logic (Express)
│   │   ├── controllers/      # Logika penanganan request ke API
│   │   ├── routes/           # Definisi endpoint API sekolah
│   │   └── services/         # Business logic & Data access
│   ├── components/           # Reusable React components
│   ├── App.tsx               # Main Frontend Application
│   └── main.tsx              # Entry point React
├── package.json              # Manajemen dependensi & Scripts
└── vite.config.ts            # Konfigurasi bundling dan proxy API
```

## 🏃 Cara Menjalankan

1. Instalasi dependensi:
   ```bash
   npm install
   ```
2. Jalankan dalam mode pengembangan:
   ```bash
   npm run dev
   ```
   *Server akan berjalan di port 3000.*

3. Build untuk produksi:
   ```bash
   npm run build
   npm start
   ```

## ✨ Clean Code Implementation

Aplikasi ini menerapkan prinsip **Clean Code**:
- **Separation of Concerns**: Logika backend dipisah menjadi layer controller dan service.
- **Dynamic Components**: Penggunaan `DynamicIcon` untuk menangani rendering ikon secara fleksibel berdasarkan data API.
- **Type Safety**: Penggunaan interface TypeScript di seluruh aplikasi untuk mencegah bug runtime.
- **Reusable UI**: Struktur komponen yang terfragmentasi untuk mempermudah pengembangan fitur di masa depan.
