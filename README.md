# Jobsheet: Pengenalan SDLC

Website **single page** untuk tugas praktikum **Pengenalan Software Development Life Cycle (SDLC)** —
studi kasus **Aplikasi Peminjaman Barang Laboratorium SMK PGRI 2 Ponorogo**.

- **Mata Pelajaran:** Pemrograman Berorientasi Objek / Rekayasa Perangkat Lunak
- **Kelas:** XII RPL · **Alokasi:** 4 JP (180 menit)
- **Teknologi:** Vite · React 19 · TypeScript · Tailwind CSS v4 · framer-motion · lucide-react

## Fitur

- Navbar sticky dengan efek glass (blur) + anchor link + **toggle dark/light mode** (tersimpan di `localStorage`)
- Hero: judul, subjudul studi kasus, badge info, tombol CTA "Lihat Tahapan"
- Studi kasus: kartu penjelasan, grid 6 fitur, callout catatan *"fitur bertambah setiap semester"*
- **Tahapan SDLC**: timeline/stepper interaktif (horizontal di desktop, vertikal di mobile),
  progress indicator, dan panel detail dengan animasi
- **Tabel jawaban** (kolom *Tahapan SDLC* & *Apa yang dilakukan?*): baris zebra, hover highlight,
  berubah jadi kartu di mobile, tombol **Cetak / Unduh PDF**
- Perbandingan **Waterfall vs Agile** + kesimpulan model yang direkomendasikan
- Footer dengan kolom **nama siswa/kelas yang bisa diedit** (tersimpan di `localStorage`)

## Cara Install

```bash
npm install
```

## Menjalankan (Development)

```bash
npm run dev
```

Buka <http://localhost:5173>.

## Build & Preview (Produksi)

```bash
npm run build     # hasilnya di folder dist/
npm run preview   # menjalankan hasil build
```

## Struktur Folder

```
src/
├── components/
│   ├── Navbar.tsx          # navbar sticky glass + menu mobile
│   ├── ThemeToggle.tsx     # tombol gelap/terang
│   ├── Hero.tsx            # section pembuka
│   ├── CaseStudy.tsx       # studi kasus + 6 kartu fitur + callout
│   ├── SdlcTimeline.tsx    # stepper interaktif 7 tahap + panel detail
│   ├── SdlcTable.tsx       # tabel jawaban + tombol cetak
│   ├── ModelComparison.tsx # perbandingan Waterfall vs Agile
│   ├── SectionHeading.tsx  # judul section bersama
│   ├── Reveal.tsx          # animasi scroll (hormati prefers-reduced-motion)
│   └── Footer.tsx          # identitas siswa editable (localStorage)
├── data/
│   └── sdlc.ts             # SELURUH data (tahapan, fitur, model) terpisah dari komponen
├── hooks/
│   └── useTheme.ts         # state tema + sinkronisasi class .dark & localStorage
├── App.tsx                 # susunan section halaman
├── main.tsx
└── index.css               # Tailwind v4, token tema, print stylesheet
```

## Deploy ke Vercel

1. Push kode ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New → Project** → impor repository.
3. Framework preset: **Vite** (otomatis terdeteksi).
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy.**

Atau via CLI:

```bash
npm i -g vercel
vercel --prod
```

## Deploy ke Netlify

1. Buka [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
2. Pilih repository, isi:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Deploy site.**

Atau via CLI:

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## Cetak / Unduh PDF

Klik tombol **"Cetak / Unduh PDF"** pada section Tabel Jawaban → pilih *Save as PDF* pada dialog cetak.
Print stylesheet membersihkan tampilan sehingga hanya tabel jawaban yang tercetak.

## Catatan Aksesibilitas & Responsif

- Elemen semantik (`header`, `main`, `section`, `nav`, `footer`), `aria-label`, `aria-current="step"`,
  skip-link, dan fokus keyboard terlihat.
- Kontras teks memenuhi standar **WCAG AA** di mode terang & gelap.
- Mobile-first, diuji pada lebar 375px, 768px, dan 1280px tanpa scroll horizontal.
- Animasi menghormati preferensi `prefers-reduced-motion`.
# SDLC
