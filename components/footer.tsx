import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";
import { TikTokIcon, YouTubeIcon } from "@/components/icons/social";

const trustLogos = [
  { label: "SMP N 1 Bantul", abbr: "SMP N 1\nBANTUL", color: "bg-emerald-700" },
  { label: "Polri", abbr: "POLRI", color: "bg-amber-700" },
  { label: "Kemenag", abbr: "KEMENAG", color: "bg-emerald-600" },
  { label: "MA", abbr: "MA", color: "bg-yellow-600" },
  { label: "Disdik", abbr: "DISDIK", color: "bg-rose-700" },
  { label: "Pemda", abbr: "PEMDA", color: "bg-zinc-700" },
];

const produk = [
  { label: "Yearbook", href: "#yearbook" },
  { label: "Gift Memory", href: "#gift" },
  { label: "Wedding Story", href: "#wedding" },
  { label: "Produk Fisik", href: "#produk-fisik" },
];
const perusahaan = [
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Blog", href: "#blog" },
  { label: "Karir", href: "#karir" },
  { label: "Kontak", href: "#kontak" },
];
const bantuan = [
  { label: "FAQ", href: "#faq" },
  { label: "Panduan", href: "#panduan" },
  { label: "Kebijakan Privasi", href: "#privasi" },
  { label: "Syarat Layanan", href: "#syarat" },
];

export function Footer() {
  return (
    <footer
      id="kontak"
      className="relative overflow-hidden border-t border-warm-200/60 bg-cream-50"
    >
      <div className="container py-14 sm:py-16">
        {/* Trust line + logos */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-warm-700 sm:text-sm sm:normal-case sm:tracking-normal">
            Dipercaya oleh ribuan sekolah, keluarga, dan pasangan di
            seluruh Indonesia.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {trustLogos.map((logo) => (
              <div
                key={logo.label}
                title={logo.label}
                className={`flex h-12 w-12 items-center justify-center rounded-full ${logo.color} text-[8px] font-bold leading-tight text-white shadow-sm ring-2 ring-cream-50`}
              >
                <span className="text-center whitespace-pre-line">
                  {logo.abbr}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="my-10 h-px w-full bg-warm-200/60" />

        {/* Nav columns */}
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-4">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-900">
              Produk
            </h3>
            <ul className="mt-4 space-y-3">
              {produk.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-warm-700 transition-colors hover:text-forest-800"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-900">
              Perusahaan
            </h3>
            <ul className="mt-4 space-y-3">
              {perusahaan.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-warm-700 transition-colors hover:text-forest-800"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-900">
              Bantuan
            </h3>
            <ul className="mt-4 space-y-3">
              {bantuan.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-warm-700 transition-colors hover:text-forest-800"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-900">
              Ikuti Kami
            </h3>
            <div className="mt-4 flex items-center gap-2">
              {[
                { icon: Instagram, label: "Instagram", href: "#instagram" },
                { icon: Facebook, label: "Facebook", href: "#facebook" },
                { icon: TikTokIcon, label: "TikTok", href: "#tiktok" },
                { icon: YouTubeIcon, label: "YouTube", href: "#youtube" },
              ].map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-200 text-warm-700 transition-all hover:border-forest-300 hover:bg-forest-50 hover:text-forest-800"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-warm-200/60 pt-6 text-xs text-warm-600 sm:flex-row sm:items-center">
          <p>© 2026 MemoryKeeper.id · Keep Every Story</p>
          <p className="font-display text-sm italic text-warm-700">
            Karena Setiap Kehidupan Layak Dikenang
          </p>
        </div>
      </div>
    </footer>
  );
}
