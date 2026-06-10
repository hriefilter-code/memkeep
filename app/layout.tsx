import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = "https://memorykeeper.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "MemoryKeeper.id — Gantungan Kunci Kenangan Anak dengan QR Code | Keep Every Story",
    template: "%s | MemoryKeeper.id",
  },
  description:
    "Gantungan kunci spesial dengan QR Code yang menyimpan foto, video, suara, dan cerita masa kecil anak dalam satu kenangan yang dapat dibuka kapan saja. Hadiah paling berkesan untuk keluarga.",
  keywords: [
    "gantungan kunci kenangan",
    "hadiah ulang tahun anak",
    "kado kelahiran bayi",
    "kenangan keluarga",
    "memory keeper",
    "qr code kenangan",
    "hadiah kakek nenek",
    "album kenangan anak",
    "gift untuk orang tua",
    "memorykeeper.id",
  ],
  authors: [{ name: "MemoryKeeper.id" }],
  creator: "MemoryKeeper.id",
  publisher: "MemoryKeeper.id",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "MemoryKeeper.id",
    title:
      "MemoryKeeper.id — Simpan Masa Kecil Mereka Sebelum Menjadi Kenangan",
    description:
      "Gantungan kunci dengan QR Code yang menyimpan foto, video, suara, dan cerita tumbuh kembang si kecil. Hadiah paling berkesan untuk keluarga.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MemoryKeeper.id — Keep Every Story",
    description:
      "Gantungan kunci kenangan anak dengan QR Code. Simpan foto, video, suara, dan cerita masa kecil mereka.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23546b44'/%3E%3Cpath d='M9 12 Q9 9 12 9 L20 9 Q23 9 23 12 L23 20 Q23 23 20 23 L12 23 Q9 23 9 20 Z' fill='none' stroke='%23fdfcf7' stroke-width='1.6' stroke-linejoin='round'/%3E%3Ccircle cx='16' cy='16' r='3' fill='none' stroke='%23fdfcf7' stroke-width='1.6'/%3E%3Ccircle cx='12.5' cy='12.5' r='0.8' fill='%23fdfcf7'/%3E%3Ccircle cx='19.5' cy='12.5' r='0.8' fill='%23fdfcf7'/%3E%3Ccircle cx='12.5' cy='19.5' r='0.8' fill='%23fdfcf7'/%3E%3C/svg%3E",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcf7" },
    { media: "(prefers-color-scheme: dark)", color: "#fdfcf7" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: "MemoryKeeper.id — Gantungan Kunci Kenangan Anak",
              description:
                "Gantungan kunci spesial dengan QR Code yang menyimpan foto, video, suara, dan cerita masa kecil anak.",
              brand: {
                "@type": "Brand",
                name: "MemoryKeeper.id",
              },
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                priceCurrency: "IDR",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "128",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
