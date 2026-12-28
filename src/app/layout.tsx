import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileBar from "@/components/StickyMobileBar";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { siteConfig } from "@/data/site";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Dezinfeksiya xizmati Toshkentda`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Toshkentda uy, hovli va ofislar uchun professional dezinfeksiya xizmati. Pashsha, chivin, sichqon, chayon, qandala va suvaraklarga qarshi xavfsiz ishlov berish.",
  keywords: [
    "dezinfeksiya Toshkent",
    "dezinseksiya",
    "zararkunandalarga qarshi kurash",
    "pashsha",
    "chivin",
    "sichqon",
    "chayon",
    "qandala",
    "suvarak",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} — Dezinfeksiya xizmati Toshkentda`,
    description:
      "Toshkent shahrida uylar va ofislar uchun dezinfeksiya xizmati. Hidsiz vositalar, shaffof narxlar, 24/7 aloqa.",
    locale: "uz_UZ",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Dezinfeksiya xizmati Toshkentda`,
    description:
      "Toshkentda uy va ofislar uchun dezinfeksiya va zararkunandalarga qarshi kurash xizmati.",
    images: [siteConfig.ogImage],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phoneE164,
  image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
  areaServed: {
    "@type": "City",
    name: siteConfig.serviceArea,
  },
  openingHours: siteConfig.openingHoursSchema,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable}`}
    >
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Providers>
          <div className="min-h-screen bg-background">
            <Navbar />
            {children}
            <Footer />
            <StickyMobileBar />
          </div>
          <Toaster />
          <Sonner />
        </Providers>
      </body>
    </html>
  );
}
