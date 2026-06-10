# MemoryKeeper.id — Redesign Spec (v2)

## Project Context

MemoryKeeper.id — platform kenangan digital & produk fisik premium untuk keluarga Indonesia. Targetnya emosional, bukan teknologi. Brand harus terasa seperti hadiah premium, bukan aplikasi SaaS.

## Layout (top → bottom)

1. **Navbar** — Logo + tagline, 6 nav items (Yearbook, Gift Memory, Wedding Story, **Produk Fisik [NEW]**, Harga, Tentang Kami), Masuk (outline) + Mulai Sekarang (filled)
2. **Hero** — Headline "Kenangan Digital Lebih Bermakna Ketika Bisa Disentuh." + product showcase composition (phone mockup + keychain + acrylic + pendant) di kanan + 3 floating badges
3. **Pilih Cara Anda** — 3 service type cards: Yearbook Digital (green), Gift Memory (coral), Wedding Story (plum)
4. **Benda Fisik** — 5 feature pills + 6 product grid (QR Card, Acrylic Keychain, NFC Card, NFC Keychain, Memorial Plaque, Legacy Pendant)
5. **Membuat Kenangan Jadi Mudah** — 5 step horizontal dengan arrow connector
6. **Final CTA** — Dark green banner dengan 4 trust features
7. **Footer** — Trust text + 6 government/lembaga logos + 3 kolom nav + social

## Color System (NO blue/purple as primary)

- **Forest/Primary:** `#1d2f1a` (deep forest green) — tombol utama, banner, footer
- **Forest Hover:** `#243c20`
- **Sage 50–100:** backgrounds, badges
- **Cream 50–100:** page background, soft sections
- **Coral 400–500:** Gift Memory accent
- **Plum 400–500:** Wedding Story accent
- **Warm 400–500:** Wedding/accent copy

## Typography

- Display: **Fraunces** (serif) — semua heading besar, italic emphasis
- Body: **DM Sans** (sans) — paragraf, button, label

## Spacing

- Section padding: `py-24 sm:py-32`
- Container: existing 1280px max
- Card padding: `p-7` atau `p-8`
- Card border-radius: `rounded-2xl` untuk produk, `rounded-3xl` untuk service
- Button: `rounded-full` (pill)

## Components Touched

- `tailwind.config.ts` (new palette)
- `components/navbar.tsx` (rewrite nav)
- `components/sections/hero.tsx` (rewrite showcase)
- `components/sections/choose-memory.tsx` (NEW: 3 service cards)
- `components/sections/products.tsx` (rewrite → 6 products)
- `components/sections/how-it-works.tsx` (rewrite → 5 steps with arrows)
- `components/sections/final-cta.tsx` (rewrite → dark green banner)
- `components/footer.tsx` (rewrite with trust logos)
- `app/page.tsx` (reorder + remove obsolete sections)
- DELETE: `components/sections/story.tsx`, `components/sections/whats-inside.tsx`, `components/sections/scan-mockup.tsx`, `components/sections/testimonials.tsx`, `components/sections/faq.tsx`

## Asset Requirements

- 6 product photos (square 1:1): QR Card, Acrylic Keychain, NFC Card, NFC Keychain, Memorial Plaque, Legacy Pendant
- 3 service preview mockups (could be SVG-based for cleanliness)
- Logo SVG untuk trust badges (SMP, POLRI, KEMENAG, MA, dll) — pakai SVG inisial sebagai placeholder

## Constraints

- Mobile-first
- Tetap gunakan Next.js 15 + TypeScript + Tailwind + Framer Motion
- Jangan ubah routing, logika, atau business logic
- Reuse Button, Badge, Card dari components/ui/
- Tetap SEO friendly, lang="id"
