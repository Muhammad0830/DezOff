"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ContactButtons } from "@/components/common/ContactButtons";
import { siteConfig } from "@/data/site";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <nav aria-label="Asosiy navigatsiya" className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <BrandLogo />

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

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={siteConfig.telHref}
              className="flex items-center gap-2 text-foreground hover:text-primary font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <Button variant="hero" size="sm" className="rounded-xl px-5 font-semibold" asChild>
              <a href={siteConfig.telHref}>Qo‘ng‘iroq qilish</a>
            </Button>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-accent transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background animate-fade-in">
            <div className="space-y-1">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2.5 px-2 rounded-lg text-foreground hover:bg-accent hover:text-primary transition-colors text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="pt-4 mt-3 border-t border-border space-y-2.5">
              <a
                href={siteConfig.telHref}
                className="flex items-center gap-2 px-2 py-1 text-foreground font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <ContactButtons
                size="sm"
                telegramLabel="Telegram"
                fullWidth
                className="grid grid-cols-2 gap-2.5 pt-1"
                onAction={() => setIsOpen(false)}
              />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
