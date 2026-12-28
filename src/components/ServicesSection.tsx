"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { pests } from "@/data/pests";
import { PestIcon } from "@/components/PestIcon";
import { Button } from "@/components/ui/button";

const INITIAL_VISIBLE_COUNT = 6;

const ServicesSection = () => {
  const [showAll, setShowAll] = useState(false);
  const visiblePests = showAll ? pests : pests.slice(0, INITIAL_VISIBLE_COUNT);
  const remainingCount = pests.length - INITIAL_VISIBLE_COUNT;

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Qaysi zararkunandalarga qarshi kurashamiz
          </h2>
          <p className="text-muted-foreground text-base">
            Har bir zararkunanda turi uchun alohida tekshirilgan usul va mos preparat tanlanadi.
          </p>
        </div>

        {/* Pest Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePests.map((pest) => (
            <Link
              key={pest.id}
              href={`/pest/${pest.id}`}
              className="group flex flex-col justify-between bg-card rounded-2xl p-6 border border-border card-elevated hover:border-primary/50"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <PestIcon id={pest.id} className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {pest.name}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-2">
                  {pest.shortDescription}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm group-hover:gap-2.5 transition-all">
                <span>Batafsil</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>

        {/* Show More / Less Toggle */}
        {remainingCount > 0 && (
          <div className="mt-8 text-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-xl px-6 border border-primary/30 text-primary hover:bg-accent hover:text-primary font-semibold"
            >
              {showAll ? (
                <>
                  Kamroq ko‘rsatish
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Ko‘proq ko‘rish (+{remainingCount})
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
