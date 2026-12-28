"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Send, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/common/BrandLogo";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <nav aria-label="Asosiy navigatsiya" className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16 md:h-20">
            <BrandLogo />

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-7">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Right CTAs (Phone block + Telegram pill) */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href={siteConfig.telHref}
                className="flex items-center gap-2.5 group whitespace-nowrap"
              >
                <span className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {siteConfig.workingHours}
                  </span>
                  <span className="font-heading text-sm font-extrabold text-foreground group-hover:text-primary transition-colors tracking-tight">
                    {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>
              <Button
                size="sm"
                className="rounded-full h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-sm"
                asChild
              >
                <a
                  href={siteConfig.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>
              </Button>
            </div>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-accent transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-In Drawer & Blurred Backdrop */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!isOpen}
      >
        {/* Blurred dark overlay (left 30% + behind drawer) */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/45 backdrop-blur-sm"
        />

        {/* Right-to-left 70vw full-height panel */}
        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menyu"
          className={cn(
            "absolute top-0 right-0 bottom-0 w-[70vw] max-w-xs h-[100dvh] bg-background border-l border-border shadow-2xl flex flex-col justify-between p-5 transition-transform duration-300 ease-out",
            isOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
              <BrandLogo size="sm" />
              <button
                type="button"
                aria-label="Menyuni yopish"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg text-foreground hover:bg-accent transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobil navigatsiya" className="space-y-1">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-3 rounded-xl text-foreground hover:bg-accent hover:text-primary transition-colors text-base font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-4 border-t border-border space-y-3 text-sm">
            <a
              href={siteConfig.telHref}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 text-foreground hover:text-primary font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.serviceArea}</span>
            </div>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.workingHours}</span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
