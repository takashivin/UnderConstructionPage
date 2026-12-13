<div align="center">

# Prima · Al-Fajar — Under Construction Page

Halaman statis *under construction* bergaya minimalis Google Material 3 untuk **[primalfajar.my.id](https://primalfajar.my.id)**, ringan tanpa *framework*, otomatis mengikuti tema perangkat, dan terintegrasi dengan form saran Supabase.

[![Live Site](https://img.shields.io/badge/Live-primalfajar.my.id-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://primalfajar.my.id)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#struktur-file)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#struktur-file)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#struktur-file)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](#3-setup-supabase)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)](#4-deploy-ke-github-pages)

<br />

<img src="./preview.jpg" alt="Preview Prima · Al-Fajar Under Construction Page" width="760" />

</div>

---

## Apa Ini?

Proyek ini adalah halaman sementara (*under construction page*) berbasis **HTML, CSS, dan Vanilla JavaScript** murni tanpa *dependency* maupun *build step*. Seluruh teks dan *toggle* fitur dikendalikan dari satu file konfigurasi (`config.js`), sementara fitur kirim saran dipisah ke modul terpisah (`feedback.js`) yang hanya dimuat saat diaktifkan.

## Gunanya Apa?

- **Penanda domain aktif**: Menampilkan halaman yang rapi, hidup, dan profesional di `primalfajar.my.id` selama situs utama masih dalam tahap pengembangan.
- **Menampung masukan pengunjung**: Memungkinkan pengunjung langsung mengirim saran ke database **Supabase** tanpa perlu membuat *backend* sendiri.
- **Siap dibagikan di media sosial**: Dilengkapi meta tag **Open Graph** dan **Twitter Card** (`preview.jpg`) agar tampilan link di WhatsApp, Telegram, Discord, dan X selalu informatif.
- **Mudah dipakai ulang**: Cukup ubah isi `config.js` untuk menyesuaikan teks, status error animasi, atau menyalakan/mematikan fitur saran.

## Fitur

- **Sinkronisasi Tema Otomatis (Light & Dark Mode)** — Mengikuti preferensi OS/perangkat secara *real-time* melalui `prefers-color-scheme`, termasuk warna *browser bar* (`theme-color`) dan seluruh warna ilustrasi SVG.
- **Ilustrasi SVG Animasi** — Mockup layar desktop & mobile dengan efek *shimmer*, garis *wireframe* bergerak, elemen geometris mengambang, dan tampilan status **503 Service Unavailable** yang muncul secara acak & independen di layar desktop maupun HP.
- **Konfigurasi Terpusat (`config.js`)** — Semua teks halaman utama (`page`), pengaturan animasi (`animation`), dan teks/toggle saran (`feedback`) dipisah rapi dalam satu objek `CONFIG`.
- **Form Saran Opsional (*Lazy-Loaded*)** — Jika `CONFIG.feedback.enabled` diset ke `false`, tombol & popup dihapus dari DOM dan `feedback.js` tidak di-download oleh browser sama sekali.
- **Animasi Kirim Interaktif** — Tombol pil berubah menjadi lingkaran pesawat kertas → terbang dari kiri ke kanan di dalam popup → berubah menjadi centang hijau yang membesar dan naik ke tengah layar konfirmasi.
- **Keamanan Database via RLS** — Pengiriman data menggunakan Supabase REST API (`sb_publishable_`) dengan kebijakan *Row Level Security* (*insert-only*) dari `schema.sql`.
- **Responsif di Semua Perangkat** — Rapi di HP (termasuk layar kecil & *landscape*), tablet, dan laptop, lengkap dengan pencegahan 1 kata yatim (*widow*) di baris bawah subteks serta perlindungan anti-blok pada teks animasi dan tombol.

## Struktur File

```text
.
├── index.html      # Struktur halaman, SVG ilustrasi animasi, meta Open Graph & modal
├── styles.css      # Desain Material 3, Light/Dark mode, responsif & animasi CSS
├── config.js       # Konfigurasi terpusat (teks halaman, animasi, dan toggle feedback)
├── app.js          # Logika tema, animasi acak 503, dan loader dinamis feedback.js
├── feedback.js     # Modul popup saran, animasi kirim, dan integrasi Supabase REST API
├── schema.sql      # Skema tabel `public.saran` + kebijakan RLS Supabase
├── preview.jpg     # Gambar thumbnail Open Graph / Twitter Card (16:9)
├── favicon.png     # Ikon tab browser (mudah diganti dengan menimpa file ini)
└── README.md       # Dokumentasi proyek
```

## Cara Penggunaan

### 1. Jalankan Secara Lokal
Karena proyek ini murni file statis tanpa proses *build*, cukup buka `index.html` langsung di browser atau jalankan server statis sederhana:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.

### 2. Ubah Teks & Fitur (`config.js`)
Buka `config.js` dan sesuaikan isi masing-masing grup:

```js
const CONFIG = {
  page: {
    title: 'Prima · Al-Fajar',
    headline: 'Situs sedang dalam pengembangan.',
    subtext: 'Developer sedang mengerjakan pengembangan ini & butuh saran dari Anda.',
    footer: 'primalfajar.my.id · Build 2026.12'
  },
  animation: {
    enabled: true,
    statusCode: '503',
    statusLabel: 'Service Unavailable',
    minIntervalMs: 2300,
    maxIntervalMs: 5500,
    minShowMs: 1900,
    maxShowMs: 3100
  },
  feedback: {
    enabled: true,
    buttonText: 'Berikan Saran',
    modalTitle: 'Berikan Saran',
    nameLabel: 'Nama',
    optionalLabel: '(opsional)',
    namePlaceholder: 'Anonim',
    messageLabel: 'Saran',
    messagePlaceholder: 'Tulis saran kamu di sini...',
    submitButton: 'Kirim Saran',
    successTitle: 'Saran terkirim',
    successDescription: 'Terima kasih atas masukannya.',
    emptyError: 'Tulis saran kamu terlebih dahulu.',
    submitError: 'Gagal mengirim saran. Coba lagi beberapa saat.'
  }
};
```

> [!NOTE]
> Set `CONFIG.feedback.enabled` ke `false` jika ingin menyembunyikan tombol saran tanpa memuat `feedback.js`. Untuk mengganti ikon browser atau thumbnail link, cukup timpa `favicon.png` dan `preview.jpg`.

### 3. Setup Supabase
1. Buka **Supabase Dashboard → SQL Editor**.
2. Salin seluruh isi file [`schema.sql`](./schema.sql) lalu klik **Run**.
3. Tabel `public.saran` beserta kebijakan **RLS** (*insert-only* untuk `anon` & `authenticated`) langsung aktif.

> [!IMPORTANT]
> Selalu gunakan **publishable key (`sb_publishable_...`)** di sisi *frontend* dan jangan pernah memasukkan *secret key (`sb_secret_...`)* ke dalam kode JavaScript publik.

### 4. Deploy ke GitHub Pages
1. *Push* seluruh file ke repository GitHub (pastikan repository **Public** jika menggunakan akun GitHub Free).
2. Masuk ke **Settings → Pages**.
3. Pada **Build and deployment → Source**, pilih **GitHub Actions** (atau **Deploy from a branch** → `main` / `/ (root)`).
4. Jika menggunakan custom domain (`primalfajar.my.id`), arahkan DNS (`CNAME` / `A` record dengan status **DNS only** di Cloudflare), masukkan domain di kolom **Custom domain**, lalu aktifkan **Enforce HTTPS** setelah sertifikat aktif.
