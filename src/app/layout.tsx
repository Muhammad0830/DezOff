import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "PestGuardPro — Professional dezinfeksiya xizmatlari",
    template: "%s | PestGuardPro",
  },
  description:
    "Uylar va korxonalar uchun professional dezinfeksiya xizmatlari. Pashsha, chivin, kemiruvchi, chayon va boshqa zararkunandalarga qarshi kurash. 5+ yillik tajriba, 24/7 xizmat.",
  keywords: [
    "dezinfeksiya",
    "dezinseksiya",
    "zararkunandalarga qarshi kurash",
    "pashsha",
    "chivin",
    "kemiruvchi",
    "chayon",
    "qandala",
  ],
  authors: [{ name: "PestGuardPro" }],
  openGraph: {
    title: "PestGuardPro — Zararkunandalarga qarshi xizmatlar",
    description:
      "Professional dezinfeksiya va zararkunandalarga qarshi xizmatlar. 5+ yillik tajriba, 24/7 tezkor yordam.",
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PestGuardPro — Zararkunandalarga qarshi xizmatlar",
  },
  icons: {
    icon: "/favicon.ico",
  },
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
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <div className="min-h-screen bg-background">
            <Navbar />
            {children}
            <Footer />
          </div>
          <Toaster />
          <Sonner />
        </Providers>
      </body>
    </html>
  );
}
