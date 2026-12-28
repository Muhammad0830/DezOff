import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

const footerLinks = [
  { name: "Xizmatlar", href: "/#services" },
  { name: "Narxlar", href: "/#pricing" },
  { name: "Savollar", href: "/#faq" },
  { name: "Aloqa", href: "/#contact" },
];

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-8 pb-24 md:py-8">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <span className="block font-heading font-extrabold text-base text-foreground leading-tight">
                {siteConfig.name}
              </span>
              <span className="block text-xs text-muted-foreground">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav aria-label="Footer navigatsiyasi" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. {siteConfig.serviceArea}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
