# MemoryKeeper.id — Landing Page Premium

Landing page premium berbahasa Indonesia untuk MemoryKeeper.id — gantungan kunci kenangan anak dengan QR Code.

## Tech Stack

- **Next.js 15** (App Router) + **TypeScript**
- **TailwindCSS 3** dengan custom design system (sage, cream, warm)
- **ShadCN UI** components (Button, Badge, Card)
- **Framer Motion** untuk animasi
- **Static Export** (`output: "export"`) untuk loading sangat cepat

## Struktur

```
memorykeeper/
├── app/                 # Next.js App Router (layout, page, globals.css)
├── components/
│   ├── ui/              # ShadCN-style Button, Badge, Card
│   ├── sections/        # 9 section utama (Hero, Story, Products, dll)
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/utils.ts         # cn() utility
├── public/images/       # 12 foto premium lokal (no watermark)
├── out/                 # Pre-built static site (siap di-host)
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

## Cara Menjalankan

### 1. Lihat versi build (paling cepat)

`out/` adalah static site hasil `next build`. Serve dengan apapun:

```bash
# Opsi A: Python
cd out && python3 -m http.server 3000

# Opsi B: Node serve
npx serve out -p 3000

# Opsi C: Buka langsung
open out/index.html
```

### 2. Development mode (dengan hot reload)

```bash
npm install
npm run dev
# buka http://localhost:3000
```

### 3. Build ulang dari source

```bash
npm install
npm run build      # hasil di /out
```

## Sections

1. **Hero** — Ibu & anak, headline emosional, keychain mockup overlay
2. **Cerita Emosional** — Timeline Bayi → Remaja
3. **Produk** — 3 varian: Akrilik, Kayu, Metal
4. **Apa yang Tersimpan** — 6 kategori kenangan
5. **Cara Kerja** — 5 langkah penggunaan
6. **Mockup Scan QR** — Phone mockup "Halo, Saya Aisyah"
7. **Testimoni** — 3 testimoni keluarga
8. **FAQ** — Pertanyaan umum (bonus)
9. **CTA Akhir** — Full-bleed dengan family photo
10. **Footer** — Brand, navigasi, social

## Brand

- **Sage Green**, **Cream**, **Putih**, **Abu Hangat**
- Font: Fraunces (serif display) + DM Sans (sans body)
- Tone: Hangat, keluarga, emosional, elegan, modern, premium

## SEO

Metadata lengkap, OpenGraph, JSON-LD Product schema, lang="id".

© 2026 MemoryKeeper.id — Keep Every Story
