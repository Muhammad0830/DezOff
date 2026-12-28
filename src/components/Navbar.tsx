"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, ShieldCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

const navLinks = [
  { name: "Xizmatlar", href: "/#services" },
  { name: "Narxlar", href: "/#pricing" },
  { name: "Savollar", href: "/#faq" },
  { name: "Aloqa", href: "/#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <nav aria-label="Asosiy navigatsiya" className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tight text-foreground">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right CTA */}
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

          {/* Mobile Menu Toggle */}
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

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background animate-fade-in">
            <div className="space-y-1">
              {navLinks.map((link) => (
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
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Button variant="hero" size="sm" className="w-full rounded-xl font-semibold" asChild>
                  <a href={siteConfig.telHref} onClick={() => setIsOpen(false)}>
                    <Phone className="w-4 h-4" />
                    Qo‘ng‘iroq qilish
                  </a>
                </Button>
                <Button variant="outline" size="sm" className="w-full rounded-xl font-semibold" asChild>
                  <a
                    href={siteConfig.telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                  >
                    <Send className="w-4 h-4" />
                    Telegram
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
