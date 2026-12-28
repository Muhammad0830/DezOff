import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pests } from "@/data/pests";
import { siteConfig } from "@/data/site";
import { PestIcon } from "@/components/PestIcon";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertTriangle, Search, Shield, Syringe, Phone, Send, CheckCircle2 } from "lucide-react";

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
    title: `${pest.name}ga qarshi kurash Toshkentda`,
    description: `${pest.shortDescription} ${siteConfig.serviceArea} bo‘ylab professional dezinfeksiya — ${siteConfig.name}.`,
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
    <main>
      {/* Hero */}
      <section className="bg-surface border-b border-border pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Xizmatlarga qaytish
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-accent text-primary flex items-center justify-center shrink-0">
              <PestIcon id={pest.id} className="w-9 h-9" />
            </div>
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-2">
                {pest.name} — qarshi kurash
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg max-w-2xl">
                {pest.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Umumiy ma'lumot */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-3">
                  Umumiy ma’lumot
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  {pest.fullDescription}
                </p>
              </div>

              {/* Dangers */}
              <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    Salomatlik va xavfsizlikka tahdidlar
                  </h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-3.5">
                  {pest.dangers.map((danger, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <span className="w-2 h-2 rounded-full bg-destructive mt-2 shrink-0" />
                      <span className="text-foreground">{danger}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Signs */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
                    <Search className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    Zararkunandalar mavjudligi belgilari
                  </h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-3.5">
                  {pest.signs.map((sign, index) => (
                    <li key={index} className="flex items-start gap-3 bg-surface border border-border p-4 rounded-2xl">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-sm sm:text-base text-foreground">{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prevention */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    Oldini olish bo‘yicha tavsiyalar
                  </h2>
                </div>
                <ul className="space-y-3">
                  {pest.prevention.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div className="bg-surface border border-primary/20 rounded-2xl p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
                    <Syringe className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    Bizning kurashish usulimiz
                  </h2>
                </div>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  {pest.treatment}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* CTA Card */}
              <div className="bg-card border-2 border-primary/25 rounded-2xl p-6 shadow-sm lg:sticky lg:top-28">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {pest.name}: yordam kerakmi?
                </h3>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                  {siteConfig.serviceArea} bo‘ylab bepul maslahat va xona maydoniga mos ishlov berish
                  rejasini oling.
                </p>
                <div className="space-y-2.5">
                  <Button variant="hero" size="lg" className="w-full rounded-xl h-12 font-bold" asChild>
                    <a href={siteConfig.telHref} className="inline-flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      Qo‘ng‘iroq qilish
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full rounded-xl h-12 font-semibold border border-primary/30 text-primary hover:bg-accent hover:text-primary"
                    asChild
                  >
                    <a
                      href={siteConfig.telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Telegramda yozish
                    </a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full rounded-xl text-muted-foreground hover:text-primary"
                    asChild
                  >
                    <Link href="/#contact">Bepul maslahat so‘rash</Link>
                  </Button>
                </div>
              </div>

              {/* Other Pests */}
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-4">
                  Boshqa xizmatlar
                </h3>
                <div className="space-y-3">
                  {otherPests.map((p) => (
                    <Link
                      key={p.id}
                      href={`/pest/${p.id}`}
                      className="flex items-center gap-3.5 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center shrink-0">
                        <PestIcon id={p.id} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-muted-foreground text-xs line-clamp-1">
                          {p.shortDescription}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
