"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Zap,
  Sparkles,
  Briefcase,
  Gift,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Feature = { icon: LucideIcon; label: string; description: string };
type Product = {
  name: string;
  description: string;
  image: string;
};

const features: Feature[] = [
  { icon: Zap, label: "Akses Cepat", description: "Scan atau tap" },
  { icon: Sparkles, label: "Desain Premium", description: "Elegan, tahan lama, dan eksklusif" },
  { icon: Briefcase, label: "Mudah Dibawa", description: "Kecil, ringan, selalu dekat" },
  { icon: Gift, label: "Hadiah Bermakna", description: "Lebih personal dan berkesan" },
  { icon: Users, label: "Warisan Keluarga", description: "Untuk dikenang dan diwariskan" },
];

const products: Product[] = [
  {
    name: "QR Card",
    description: "Kartu PVC premium desain elegan",
    image: "/images/product-qr-card.jpg",
  },
  {
    name: "Acrylic Keychain",
    description: "Gantungan akrilik ringan & stylish",
    image: "/images/product-acrylic-keychain.jpg",
  },
  {
    name: "NFC Card",
    description: "Tap & buka kenangan dalam sekejap",
    image: "/images/product-nfc-card.jpg",
  },
  {
    name: "NFC Keychain",
    description: "Tap & buka kenangan kapan saja",
    image: "/images/product-nfc-keychain.jpg",
  },
  {
    name: "Memorial Plaque",
    description: "Plakat akrilik premium untuk dipajang",
    image: "/images/product-memorial-plaque.jpg",
  },
  {
    name: "Legacy Pendant",
    description: "Liontin eksklusif selalu di hati",
    image: "/images/product-legacy-pendant.jpg",
  },
];

export function Products() {
  return (
    <section
      id="produk-fisik"
      className="relative overflow-hidden bg-cream-50 py-24 sm:py-32"
      aria-labelledby="produk-heading"
    >
      <div
        aria-hidden
        className="absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-sage-100/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-20 -z-10 h-96 w-96 rounded-full bg-cream-200/50 blur-3xl"
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            id="produk-heading"
            className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink-900 sm:text-4xl lg:text-[3.25rem]"
          >
            Benda Fisik,{" "}
            <span className="italic text-forest-700">
              Nilai Emosional yang Tak Tergantikan
            </span>
          </h2>
        </motion.div>

        {/* Feature pills */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex items-start gap-3 rounded-2xl border border-warm-200/60 bg-cream-50/60 p-4 backdrop-blur"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                <f.icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold leading-tight text-ink-900">
                  {f.label}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-warm-700">
                  {f.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Product grid */}
        <div className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {products.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <Button
            asChild
            className="rounded-full bg-forest-800 px-8 text-cream-50 hover:bg-forest-700"
            size="lg"
          >
            <a href="#semua-produk">Lihat Semua Produk Fisik</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-warm-200/80 bg-cream-50 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-warm"
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-cream-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-center px-3 py-4 text-center">
        <h3 className="font-display text-sm font-semibold text-ink-900">
          {product.name}
        </h3>
        <p className="mt-1 text-[11px] leading-snug text-warm-700">
          {product.description}
        </p>
      </div>
    </motion.article>
  );
}
