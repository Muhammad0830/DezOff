import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Pest } from "@/data/pests";
import { PestIcon } from "@/components/PestIcon";

interface PestHeroProps {
  pest: Pest;
}

export function PestHero({ pest }: PestHeroProps) {
  return (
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
  );
}
