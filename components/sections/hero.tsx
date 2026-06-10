"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Camera,
  ScanLine,
  Award,
  Heart,
  Star,
  Gift,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const showcaseBadges = [
  { icon: Camera, label: "WEBSITE KENANGAN" },
  { icon: Award, label: "PRODUK FISIK PREMIUM", divider: true },
  { icon: Heart, label: "WARISAN YANG TAK TERLUPAKAN", divider: true },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32"
      aria-label="Bagian utama"
    >
      {/* Soft gradient base */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 20% 10%, rgba(221,230,213,0.4), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 80%, rgba(246,236,208,0.5), transparent 60%), #fdfcf7",
        }}
      />
      <div
        aria-hidden
        className="absolute -z-10 h-full w-full bg-grain opacity-30 mix-blend-multiply"
      />

      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Copy column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-200 bg-sage-50/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-sage-800">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
              Platform Kenangan Digital & Produk Fisik Premium
            </div>

            <h1 className="mt-5 font-display text-[2.5rem] font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-[4.4rem]">
              <span className="block text-balance">Kenangan Digital</span>
              <span className="mt-1 block italic text-forest-700">
                Lebih Bermakna
              </span>
              <span className="mt-1 block text-balance">Ketika Bisa Disentuh.</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-700 sm:text-lg">
              Simpan foto, video, pesan, dan cerita dalam website kenangan.
              Lalu abadikan dengan produk fisik eksklusif yang bisa dibawa,
              dipajang, dan diwariskan lintas generasi.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="w-full bg-forest-800 text-cream-50 hover:bg-forest-700 sm:w-auto"
              >
                <Link href="#mulai">
                  <Sparkles className="h-4 w-4" />
                  Mulai Membuat Kenangan
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-warm-300 bg-transparent text-ink-800 hover:bg-cream-100 sm:w-auto"
              >
                <Link href="#contoh">Lihat Contoh</Link>
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[
                  "/images/hero-mother-child.jpg",
                  "/images/family-laughing.jpg",
                  "/images/family-birthday.jpg",
                  "/images/cta-family.jpg",
                ].map((src, i) => (
                  <span
                    key={src}
                    className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-cream-50 shadow-soft"
                    style={{ zIndex: 4 - i }}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <div className="text-sm leading-tight">
                <div className="flex items-center gap-1 text-cream-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-cream-500 text-cream-500"
                    />
                  ))}
                  <span className="ml-1.5 font-semibold text-ink-800">
                    4.9
                  </span>
                </div>
                <p className="text-warm-700">
                  <span className="font-semibold text-ink-800">1000+ keluarga</span>{" "}
                  telah mempercayai MemoryKeeper
                </p>
              </div>
            </div>
          </motion.div>

          {/* Visual column — product showcase composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="relative lg:col-span-5"
          >
            <ProductShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Product showcase composition — phone + acrylic + keychain + pendant       */
/* -------------------------------------------------------------------------- */
function ProductShowcase() {
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-[560px]">
      {/* Warm backdrop blob */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-to-br from-cream-200/60 via-cream-100/50 to-sage-100/40 blur-3xl"
      />

      {/* Soft warm panel */}
      <div className="absolute inset-x-4 bottom-0 top-12 rounded-[2.4rem] bg-gradient-to-br from-cream-100 to-warm-100 shadow-warm" />

      {/* Phone mockup — center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="absolute left-1/2 top-6 z-30 w-[44%] -translate-x-1/2"
      >
        <PhoneMock />
      </motion.div>

      {/* Acrylic plaque — right */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="absolute right-0 top-1/3 z-20 w-[40%] -rotate-3"
      >
        <AcrylicBlock />
      </motion.div>

      {/* Acrylic keychain — left, foreground */}
      <motion.div
        initial={{ opacity: 0, x: -20, rotate: -12 }}
        animate={{ opacity: 1, x: 0, rotate: -8 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="absolute -left-2 bottom-8 z-40 w-[36%]"
      >
        <AcrylicKeychain />
      </motion.div>

      {/* Gold heart pendant — right foreground */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: 8 }}
        animate={{ opacity: 1, y: 0, rotate: 6 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="absolute -right-2 bottom-16 z-30 w-[28%]"
      >
        <GoldHeartPendant />
      </motion.div>

      {/* Floating badges top right */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute -right-2 top-0 z-40 w-[55%] sm:-right-6"
      >
        <div className="rounded-2xl border border-warm-200/80 bg-cream-50/95 p-3 shadow-soft backdrop-blur">
          <div className="flex flex-col gap-2">
            {showcaseBadges.map((b, i) => (
              <div key={b.label} className="flex items-center gap-2">
                {b.divider && (
                  <span className="ml-auto text-[10px] font-bold text-warm-400">
                    +
                  </span>
                )}
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-100 text-forest-800">
                  <b.icon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-800">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.6rem] border-[6px] border-ink-900 bg-ink-900 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]">
      <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-gradient-to-br from-rose-50 via-cream-50 to-cream-100">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 text-[8px] font-semibold text-ink-900">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-3 w-16 -translate-x-1/2 rounded-full bg-ink-900" />
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-ink-900" />
            <span className="h-1.5 w-2 rounded-sm border border-ink-900" />
          </div>
        </div>

        {/* Wedding header */}
        <div className="px-4 pt-8 text-center">
          <div className="text-[7px] font-medium uppercase tracking-[0.25em] text-warm-700">
            The Wedding of
          </div>
          <div className="mt-1 font-display text-xl font-semibold italic text-rose-700">
            Vina &amp; Andi
          </div>
          <div className="mt-1 text-[9px] tracking-wider text-ink-700">
            20 · 05 · 2024
          </div>
        </div>

        {/* Hero photo placeholder */}
        <div className="mx-3 mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-warm-200 bg-cream-200">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url(/images/cta-family.jpg)",
            }}
          />
        </div>

        {/* CTAs */}
        <div className="mx-3 mt-3 space-y-1.5">
          <div className="rounded-lg bg-forest-800 px-2 py-1.5 text-center text-[8px] font-semibold text-cream-50">
            Lihat Cerita Kami
          </div>
          <div className="rounded-lg border border-warm-300 bg-cream-50 px-2 py-1.5 text-center text-[8px] font-medium text-ink-800">
            Kirim Ucapan
          </div>
        </div>
      </div>
    </div>
  );
}

function AcrylicBlock() {
  return (
    <div className="relative">
      {/* Plaque body */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-warm-200/60 bg-gradient-to-br from-cream-100/90 to-warm-100/90 p-1.5 shadow-warm backdrop-blur">
        <div className="relative h-full w-full overflow-hidden rounded-lg">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-95"
            style={{
              backgroundImage: "url(/images/cta-family.jpg)",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-br from-rose-200/10 via-transparent to-warm-200/30" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/60 to-transparent p-2">
            <div className="text-[7px] font-semibold uppercase tracking-wider text-cream-50">
              Vina &amp; Andi
            </div>
            <div className="text-[6px] text-cream-100/80">20.05.2024</div>
          </div>
          {/* QR */}
          <div className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded border border-cream-200 bg-cream-50 p-0.5">
            <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-px">
              {[1, 0, 1, 0, 1, 1, 1, 0, 1].map((v, i) => (
                <div key={i} className="bg-ink-900" style={{ opacity: v }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Wooden stand base */}
      <div className="mx-3 mt-0 h-1.5 rounded-b-lg bg-gradient-to-b from-warm-600 to-warm-800 shadow-soft" />
      <div className="mx-1 mt-0.5 h-1 rounded-b-xl bg-warm-700" />
    </div>
  );
}

function AcrylicKeychain() {
  return (
    <div className="relative drop-shadow-[0_18px_24px_rgba(55,68,47,0.25)]">
      {/* Strap */}
      <div className="absolute right-2 top-0 h-10 w-1 rounded-full bg-gradient-to-b from-warm-400 to-warm-600" />
      <div className="absolute right-2 top-10 h-2.5 w-2.5 rounded-full border-2 border-warm-500 bg-cream-50" />

      {/* Acrylic body */}
      <div className="mt-12 aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-cream-100/95 to-sage-100/80 p-1 ring-1 ring-warm-300/60 shadow-soft">
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url(/images/family-laughing.jpg)",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-1.5">
            <div className="text-[7px] font-semibold uppercase tracking-wider text-cream-50">
              Keluarga Aisyah
            </div>
            <div className="text-[6px] text-cream-100/80">Scan untuk kenangan</div>
          </div>
          {/* QR */}
          <div className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded border border-cream-200 bg-cream-50 p-0.5">
            <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-px">
              {[1, 1, 0, 1, 0, 1, 0, 1, 1].map((v, i) => (
                <div key={i} className="bg-ink-900" style={{ opacity: v }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoldHeartPendant() {
  return (
    <div className="relative drop-shadow-[0_18px_28px_rgba(160,120,40,0.35)]">
      {/* Chain */}
      <svg
        viewBox="0 0 80 60"
        className="absolute -top-12 left-1/2 h-14 w-24 -translate-x-1/2 text-amber-600"
        fill="none"
        aria-hidden
      >
        <path
          d="M5 5 Q 20 20 40 30 Q 60 40 75 5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="2 2"
          opacity="0.6"
        />
        <circle cx="5" cy="5" r="1.5" fill="currentColor" />
        <circle cx="75" cy="5" r="1.5" fill="currentColor" />
      </svg>

      {/* Heart pendant */}
      <div className="relative aspect-square w-full">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="40%" stopColor="#d97706" />
              <stop offset="80%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id="goldShine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M50 88 C 18 65, 6 42, 18 25 C 28 12, 44 14, 50 28 C 56 14, 72 12, 82 25 C 94 42, 82 65, 50 88 Z"
            fill="url(#gold)"
            stroke="#78350f"
            strokeWidth="1.5"
          />
          <path
            d="M50 88 C 18 65, 6 42, 18 25 C 28 12, 44 14, 50 28 C 56 14, 72 12, 82 25 C 94 42, 82 65, 50 88 Z"
            fill="url(#goldShine)"
          />
          {/* Inner frame */}
          <rect
            x="28"
            y="30"
            width="44"
            height="36"
            rx="3"
            fill="#1a1a18"
            stroke="#fbbf24"
            strokeWidth="1"
          />
          {/* QR pattern */}
          <g fill="#fdfcf7">
            <rect x="32" y="34" width="6" height="6" />
            <rect x="62" y="34" width="6" height="6" />
            <rect x="32" y="56" width="6" height="6" />
            <rect x="40" y="42" width="3" height="3" />
            <rect x="46" y="46" width="3" height="3" />
            <rect x="52" y="42" width="3" height="3" />
            <rect x="58" y="50" width="3" height="3" />
            <rect x="46" y="56" width="3" height="3" />
            <rect x="56" y="58" width="3" height="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}
