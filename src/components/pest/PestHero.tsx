import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Pest } from "@/data/pests";
import { PestIcon } from "@/components/PestIcon";

interface PestHeroProps {
  pest: Pest;
}

export function PestHero({ pest }: PestHeroProps) {
  return (
    <section className="bg-surface border-b border-border pt-24 pb-8 sm:pt-28 sm:pb-10">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Xizmatlarga qaytish
        </Link>

        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent text-primary flex items-center justify-center shrink-0">
            <PestIcon id={pest.id} className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div className="min-w-0">
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-1.5">
              {pest.name} — qarshi kurash
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl leading-relaxed">
              {pest.shortDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
