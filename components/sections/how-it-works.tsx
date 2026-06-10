"use client";

import { motion } from "framer-motion";
import {
  PencilLine,
  UserPlus,
  Image as ImageIcon,
  Rocket,
  Key,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: PencilLine,
    title: "Buat Project",
    description: "Pilih jenis project dan isi informasi dasar.",
  },
  {
    icon: UserPlus,
    title: "Undang Kontributor",
    description: "Bagikan link ke teman, keluarga, atau tamu.",
  },
  {
    icon: ImageIcon,
    title: "Kumpulkan Kenangan",
    description: "Semua orang upload foto, video, dan pesan.",
  },
  {
    icon: Rocket,
    title: "Publikasikan",
    description: "Website kenangan siap dibagikan dan diakses.",
  },
  {
    icon: Key,
    title: "Abadikan dengan Produk Fisik",
    description: "Cetak QR/NFC dan simpan kenangan lebih bermakna.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden bg-cream-50 py-24 sm:py-32"
      aria-labelledby="cara-kerja-heading"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-warm-300/60 to-transparent"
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
            id="cara-kerja-heading"
            className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-4xl lg:text-[3.25rem]"
          >
            Membuat Kenangan{" "}
            <span className="italic text-forest-700">Jadi Mudah</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5">
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              step={step}
              index={i}
              isLast={i === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
  isLast,
}: {
  step: Step;
  index: number;
  isLast: boolean;
}) {
  const Icon = step.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Icon bubble */}
      <div className="relative">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-warm-200 bg-cream-50 text-forest-800 shadow-soft">
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </div>
      </div>

      {/* Title + description */}
      <h3 className="mt-5 font-display text-base font-semibold text-ink-900">
        {step.title}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-warm-700">
        {step.description}
      </p>

      {/* Arrow connector (desktop only) */}
      {!isLast && (
        <div
          aria-hidden
          className="absolute right-[-14px] top-8 hidden text-warm-300 lg:right-[-22px] lg:top-8 lg:block"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
        </div>
      )}
    </motion.div>
  );
}
