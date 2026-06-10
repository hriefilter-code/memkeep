"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  CalendarCheck,
  Headphones,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const features = [
  { icon: ShieldCheck, label: "Bayar Sekali", sub: "Milik Selamanya" },
  { icon: Lock, label: "Privasi Terjaga", sub: "Data aman & terlindungi" },
  { icon: CalendarCheck, label: "Tanpa Bertanggungan", sub: "Tidak ada biaya bulanan" },
  { icon: Headphones, label: "Dukungan Pelanggan", sub: "Siap membantu Anda" },
];

export function FinalCTA() {
  return (
    <section
      id="mulai"
      className="relative overflow-hidden py-20 sm:py-24"
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] bg-forest-800 text-cream-50 sm:rounded-[2.5rem]"
        >
          {/* Subtle inner pattern */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 60% at 0% 0%, rgba(255,255,255,0.7), transparent 60%), radial-gradient(ellipse 50% 60% at 100% 100%, rgba(255,255,255,0.5), transparent 60%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay"
          />

          <div className="relative grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-16">
            {/* Left: features grid + headline */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-8 lg:gap-x-10">
                {features.map((f, i) => (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                    className="flex flex-col items-start"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cream-100/15 bg-cream-100/[0.06] text-cream-100">
                      <f.icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <div className="mt-3 font-display text-sm font-semibold leading-tight text-cream-50">
                      {f.label}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-cream-200/70">
                      {f.sub}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 lg:mt-12"
              >
                <h2
                  id="cta-heading"
                  className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-cream-50 sm:text-4xl lg:text-[2.6rem]"
                >
                  Jangan Biarkan Kenangan
                  <br />
                  <span className="italic text-cream-200">
                    Berharga Menghilang.
                  </span>
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream-200/85 sm:text-base">
                  Mulai kumpulkan cerita, foto, dan momen terbaik hari ini.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="mt-6 rounded-full bg-cream-50 text-forest-800 hover:bg-cream-100"
                >
                  <Link href="#mulai-sekarang">
                    <Sparkles className="h-4 w-4" />
                    Mulai Sekarang
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            {/* Right: product visual */}
            <div className="relative lg:col-span-4">
              <div className="relative mx-auto aspect-square w-full max-w-[280px]">
                {/* Glow */}
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full bg-cream-200/20 blur-3xl"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/images/product-acrylic-keychain.jpg"
                    alt="Gantungan kunci akrilik premium dengan QR Code"
                    fill
                    sizes="280px"
                    className="object-cover"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 70% 80% at 50% 50%, black 60%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 70% 80% at 50% 50%, black 60%, transparent 100%)",
                    }}
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
