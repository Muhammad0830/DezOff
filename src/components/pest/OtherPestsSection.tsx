import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Pest } from "@/data/pests";
import { PestIcon } from "@/components/PestIcon";

interface OtherPestsSectionProps {
  pests: Pest[];
}

export function OtherPestsSection({ pests }: OtherPestsSectionProps) {
  return (
    <section className="section-padding bg-surface border-t border-border">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-1.5">
              Boshqa xizmatlar
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Toshkentda boshqa zararkunandalarga qarshi professional ishlov berish.
            </p>
          </div>
          <Link
            href="/#services"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all shrink-0"
          >
            <span>Barchasi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pests.map((p) => (
            <Link
              key={p.id}
              href={`/pest/${p.id}`}
              className="flex flex-col justify-between p-5 bg-card rounded-2xl border border-border card-elevated hover:border-primary/50 group"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <PestIcon id={p.id} className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors">
                    {p.name}
                  </h3>
                </div>
                <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2 mb-4">
                  {p.shortDescription}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-primary font-semibold text-xs sm:text-sm group-hover:gap-2.5 transition-all">
                Batafsil
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
