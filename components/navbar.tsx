"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Yearbook", href: "#yearbook" },
  { label: "Gift Memory", href: "#gift" },
  { label: "Wedding Story", href: "#wedding" },
  { label: "Produk Fisik", href: "#produk-fisik", badge: "New" },
  { label: "Harga", href: "#harga" },
  { label: "Tentang Kami", href: "#tentang" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream-50/90 backdrop-blur-xl border-b border-warm-200/60"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="container flex h-16 items-center justify-between gap-4 sm:h-20"
      >
        {/* Logo */}
        <Link
          href="#"
          className="group flex shrink-0 items-center gap-2"
          aria-label="MemoryKeeper.id"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-forest-800 text-cream-50 shadow-soft transition-transform duration-500 group-hover:rotate-[-6deg] sm:h-10 sm:w-10">
            {/* Book + heart icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M4 5.5C4 4.67 4.67 4 5.5 4H11v15.5H5.5C4.67 19.5 4 18.83 4 18V5.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M11 4h7.5c.83 0 1.5.67 1.5 1.5V18c0 .83-.67 1.5-1.5 1.5H11V4Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M12 8.5c-.6-.7-1.5-1-2.2-.7-.7.3-1 .9-.8 1.6.2.7.8 1.3 1.7 1.7l1.3.6 1.3-.6c.9-.4 1.5-1 1.7-1.7.2-.7-.1-1.3-.8-1.6-.7-.3-1.6 0-2.2.7Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="0.8"
              />
            </svg>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-tight text-forest-900 sm:text-lg">
              Memory<span className="text-forest-600">Keeper</span>
            </span>
            <span className="mt-0.5 hidden text-[9px] uppercase tracking-[0.18em] text-warm-600 sm:block">
              Karena Setiap Kehidupan Layak Dikenang
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-ink-800 transition-colors hover:bg-cream-100 hover:text-forest-800"
              >
                {item.label}
                {item.badge && (
                  <span className="rounded-full bg-sage-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-sage-800">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden border-forest-800/30 text-forest-800 hover:bg-forest-50 sm:inline-flex"
            asChild
          >
            <Link href="#masuk">Masuk</Link>
          </Button>
          <Button
            size="sm"
            className="hidden bg-forest-800 text-cream-50 hover:bg-forest-700 sm:inline-flex"
            asChild
          >
            <Link href="#mulai">Mulai Sekarang</Link>
          </Button>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-warm-200 bg-cream-50/80 text-ink-800 transition-colors hover:bg-cream-100 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden"
          >
            <div className="container pb-6">
              <div className="rounded-3xl border border-warm-200 bg-cream-50 p-4 shadow-soft">
                <ul className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-ink-800 transition-colors hover:bg-cream-100"
                      >
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sage-800">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="#masuk" onClick={() => setOpen(false)}>
                      Masuk
                    </Link>
                  </Button>
                  <Button className="w-full" asChild>
                    <Link href="#mulai" onClick={() => setOpen(false)}>
                      Mulai Sekarang
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
