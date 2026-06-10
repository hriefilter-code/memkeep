"use client";

import { motion } from "framer-motion";
import { BookOpen, Gift, Heart, ArrowRight, GraduationCap, Users, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Service = {
  id: string;
  name: string;
  url: string;
  description: string;
  icon: typeof BookOpen;
  accent: "sage" | "coral" | "plum";
  preview: {
    title: string;
    subtitle: string;
    cover: string;
    initial: string;
  };
};

const services: Service[] = [
  {
    id: "yearbook",
    name: "Yearbook Digital",
    url: "yearbook.memorykeeper.id/smpn1bantul",
    description: "Buku kenangan digital untuk sekolah dan kampus.",
    icon: BookOpen,
    accent: "sage",
    preview: {
      title: "Ruuuge Kuuk",
      subtitle: "Sebuah kenangan dari kita",
      cover: "/images/kids-playing-fort.jpg",
      initial: "R",
    },
  },
  {
    id: "gift",
    name: "Gift Memory",
    url: "gift.memorykeeper.id/ayah60tahun",
    description: "Hadiah kenangan kolaboratif untuk orang tersayang.",
    icon: Gift,
    accent: "coral",
    preview: {
      title: "Signin Ngenang",
      subtitle: "Sebuah kenangan untukmu",
      cover: "/images/family-birthday.jpg",
      initial: "S",
    },
  },
  {
    id: "wedding",
    name: "Wedding Story",
    url: "wedding.memorykeeper.id/vinaandi",
    description: "Website pernikahan elegan untuk hari bahagia Anda.",
    icon: Heart,
    accent: "plum",
    preview: {
      title: "Vina & Andi",
      subtitle: "20 . 05 . 2024",
      cover: "/images/cta-family.jpg",
      initial: "V",
    },
  },
];

const accentMap = {
  sage: {
    chip: "bg-sage-100 text-sage-800",
    chipRing: "ring-sage-200",
    url: "text-sage-700",
    pill: "bg-sage-100 text-sage-800 border-sage-200",
    cta: "bg-sage-700 text-cream-50 hover:bg-sage-800",
    halo: "from-sage-100",
  },
  coral: {
    chip: "bg-coral-100 text-coral-700",
    chipRing: "ring-coral-200",
    url: "text-coral-700",
    pill: "bg-coral-100 text-coral-700 border-coral-200",
    cta: "bg-coral-500 text-cream-50 hover:bg-coral-600",
    halo: "from-coral-100",
  },
  plum: {
    chip: "bg-plum-100 text-plum-700",
    chipRing: "ring-plum-200",
    url: "text-plum-700",
    pill: "bg-plum-100 text-plum-700 border-plum-200",
    cta: "bg-plum-500 text-cream-50 hover:bg-plum-600",
    halo: "from-plum-100",
  },
};

export function ChooseMemory() {
  return (
    <section
      id="layanan"
      className="relative overflow-hidden bg-cream-50 py-24 sm:py-32"
      aria-labelledby="layanan-heading"
    >
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -z-10 h-72 w-[700px] -translate-x-1/2 rounded-full bg-sage-100/50 blur-3xl"
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2
            id="layanan-heading"
            className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-4xl lg:text-[3.25rem]"
          >
            Pilih Cara Anda{" "}
            <span className="italic text-forest-700">Mengabadikan Kenangan</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 sm:mt-16">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const accent = accentMap[service.accent];
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-warm-200/80 bg-cream-50 p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-warm"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${accent.halo} to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* Header row: icon + name */}
      <div className="relative flex items-start gap-4">
        <span
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-full ring-2",
            accent.chip,
            accent.chipRing
          )}
        >
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1 pt-1">
          <h3 className="font-display text-xl font-semibold leading-tight text-ink-900">
            {service.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-700">
            {service.description}
          </p>
        </div>
      </div>

      {/* Preview mockup */}
      <div className="relative mt-6">
        <ServicePreview service={service} />
      </div>

      {/* URL pill */}
      <div className="relative mt-5">
        <div
          className={cn(
            "flex items-center justify-between rounded-full border px-3.5 py-2 text-[11px] font-medium",
            accent.pill
          )}
        >
          <span className="truncate font-mono">{service.url}</span>
        </div>
      </div>

      {/* CTA */}
      <Button
        asChild
        className={cn("relative mt-4 w-full rounded-full", accent.cta)}
        size="lg"
      >
        <a href={`#${service.id}`}>
          Lihat Contoh
          <ArrowRight className="h-4 w-4" />
        </a>
      </Button>
    </motion.article>
  );
}

function ServicePreview({ service }: { service: Service }) {
  const isWedding = service.id === "wedding";
  const isGift = service.id === "gift";
  const coverBg = service.preview.cover;

  if (isWedding) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-warm-200 bg-gradient-to-br from-cream-100 to-cream-200">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{ backgroundImage: `url(${coverBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-100/80 via-transparent to-cream-100/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <div className="text-[8px] font-medium uppercase tracking-[0.3em] text-warm-700">
            The Wedding of
          </div>
          <div className="mt-1 font-display text-2xl font-semibold italic text-plum-700 sm:text-3xl">
            {service.preview.title}
          </div>
          <div className="mt-1 text-[10px] tracking-[0.2em] text-ink-700">
            {service.preview.subtitle}
          </div>
        </div>
      </div>
    );
  }

  if (isGift) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-warm-200 bg-gradient-to-br from-coral-50 via-cream-50 to-rose-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute right-3 top-3 h-10 w-10 overflow-hidden rounded-full border-2 border-cream-50 shadow-soft ring-2 ring-coral-200">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${coverBg})` }}
            />
          </div>
          <div className="absolute left-3 top-12 h-8 w-8 overflow-hidden rounded-full border-2 border-cream-50 shadow-soft ring-2 ring-coral-200">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(/images/hero-mother-child.jpg)` }}
            />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cream-50/95 to-transparent p-3">
          <div className="font-display text-lg font-semibold italic text-coral-700">
            {service.preview.title}
          </div>
          <div className="text-[9px] text-warm-700">
            {service.preview.subtitle}
          </div>
        </div>
      </div>
    );
  }

  // Yearbook
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-warm-200 bg-cream-50">
      <div className="absolute inset-0 grid grid-cols-3 gap-1 p-2">
        {[
          "/images/kids-playing-fort.jpg",
          "/images/family-laughing.jpg",
          "/images/family-birthday.jpg",
        ].map((src, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-md bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-cream-50/65 px-4 text-center backdrop-blur-[1px]">
        <div className="font-display text-2xl font-semibold italic text-sage-700 sm:text-3xl">
          {service.preview.title}
        </div>
        <div className="mt-1 text-[10px] text-ink-700">
          {service.preview.subtitle}
        </div>
      </div>
    </div>
  );
}
