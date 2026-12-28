import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, Send, Clock, Sparkles, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

const trustItems = [
  { icon: Clock, label: "Tezkor kelish" },
  { icon: Sparkles, label: "Hidsiz vositalar" },
  { icon: MapPin, label: "Toshkent bo‘ylab" },
];

const HeroSection = () => {
  return (
    <section className="bg-background pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 min-w-0">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold text-foreground tracking-tight leading-[1.12] mb-5">
              Uy va ofisingizni zararkunandalardan tozalaymiz
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              {siteConfig.serviceArea} bo‘ylab xonadonlar, hovlilar, ofislar va tijorat obyektlarini
              zamonaviy, xavfsiz vositalar bilan professional dezinfeksiya qilish xizmati.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                variant="hero"
                size="lg"
                className="rounded-xl px-7 h-12 text-sm sm:text-base font-bold"
                asChild
              >
                <a href={siteConfig.telHref} className="inline-flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  Qo‘ng‘iroq qilish
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="rounded-xl px-7 h-12 text-sm sm:text-base font-semibold border border-primary/30 text-primary hover:bg-accent hover:text-primary"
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
            </div>

            {/* Trust Row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {trustItems.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-foreground font-medium">
                  <span className="w-6 h-6 rounded-full bg-accent text-primary flex items-center justify-center shrink-0">
                    <item.icon className="w-3.5 h-3.5" />
                  </span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Technician Photo */}
          <div className="lg:col-span-6 min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-md aspect-[4/3]">
              <Image
                src={siteConfig.heroImage}
                alt="DezOff mutaxassisi zamonaviy xonadonda zararkunandalarga qarshi xavfsiz dezinfeksiya o‘tkazmoqda"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
