import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pests } from "@/data/pests";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertTriangle, Search, Shield, Syringe, Phone } from "lucide-react";

interface PestDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return pests.map((pest) => ({ id: pest.id }));
}

export async function generateMetadata({ params }: PestDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const pest = pests.find((p) => p.id === id);

  if (!pest) {
    return {
      title: "Zararkunanda topilmadi",
    };
  }

  return {
    title: `${pest.name} — qarshi kurash`,
    description: pest.shortDescription,
  };
}

export default async function PestDetailPage({ params }: PestDetailPageProps) {
  const { id } = await params;
  const pest = pests.find((p) => p.id === id);

  if (!pest) {
    notFound();
  }

  const otherPests = pests.filter((p) => p.id !== id).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom mx-auto px-6 sm:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Xizmatlarga qaytish
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <span className="text-7xl">{pest.icon}</span>
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                {pest.name} — qarshi kurash
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl">
                {pest.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Umumiy ma’lumot */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Umumiy ma’lumot</h2>
                <p className="text-muted-foreground text-lg">{pest.fullDescription}</p>
              </div>

              {/* Dangers */}
              <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Salomatlik va xavfsizlikka tahdidlar
                  </h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {pest.dangers.map((danger, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                      <span className="text-foreground">{danger}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Signs */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-accent flex items-center justify-center">
                    <Search className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Zararkunandalar mavjudligi belgilari
                  </h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-4">
                  {pest.signs.map((sign, index) => (
                    <li key={index} className="flex items-start gap-3 bg-muted p-4 rounded-xl">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span className="text-foreground">{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prevention */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-accent flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Oldini olish bo‘yicha tavsiyalar
                  </h2>
                </div>
                <ul className="space-y-3">
                  {pest.prevention.map((tip, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Syringe className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-foreground">Bizning kurashish usulimiz</h2>
                </div>
                <p className="text-muted-foreground text-lg">{pest.treatment}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* CTA Card */}
              <div className="bg-primary rounded-2xl p-6 sm:p-8 text-primary-foreground lg:sticky lg:top-28">
                <h3 className="font-serif text-2xl font-bold mb-4">{pest.name}: yordam kerakmi?</h3>
                <p className="text-primary-foreground/80 mb-6">
                  Malakali mutaxassislarimizdan bepul tekshiruv va sizga mos ishlov berish rejasini oling.
                </p>
                <Button variant="hero" size="lg" className="w-full mb-4" asChild>
                  <Link href="/#contact">Bepul narx hisoblash</Link>
                </Button>
                <Button variant="heroOutline" size="lg" className="w-full" asChild>
                  <a href="tel:+1234567890" className="flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" />
                    Qo‘ng‘iroq qiling
                  </a>
                </Button>
              </div>

              {/* Other Pests */}
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                  Boshqa zararkunandalarga qarshi xizmatlar
                </h3>
                <div className="space-y-3">
                  {otherPests.map((p) => (
                    <Link
                      key={p.id}
                      href={`/pest/${p.id}`}
                      className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:border-primary transition-colors group"
                    >
                      <span className="text-3xl">{p.icon}</span>
                      <div>
                        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-muted-foreground text-sm line-clamp-1">{p.shortDescription}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
