"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Bosh sahifa", href: "/" },
    { name: "Xizmatlar", href: "/#services" },
    { name: "Narxlar", href: "/#pricing" },
    { name: "Biz haqimizda", href: "/#about" },
    { name: "Aloqa", href: "/#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container-custom mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between gap-6 h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-serif font-bold text-xl text-foreground">
              PestGuard<span className="text-primary">Pro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-6">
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

          {/* CTA Button */}
          <div className="hidden xl:flex items-center gap-4">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-primary font-semibold">
              <Phone className="w-4 h-4" />
              <span>(123) 456-7890</span>
            </a>
            <Button asChild>
              <Link href="/#contact">Bepul narx hisoblash</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden py-4 border-t border-border animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-muted-foreground hover:text-primary transition-colors whitespace-nowrap text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-2 text-primary font-semibold">
                <Phone className="w-4 h-4" />
                <span>(123) 456-7890</span>
              </a>
              <Button className="w-full" asChild>
                <Link href="/#contact" onClick={() => setIsOpen(false)}>
                  Bepul narx hisoblash
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
