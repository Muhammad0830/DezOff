import Link from "next/link";
import { BrandLogo } from "@/components/common/BrandLogo";
import { siteConfig } from "@/data/site";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-8 pb-24 lg:py-8">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <BrandLogo size="sm" showTagline />

          <nav aria-label="Footer navigatsiyasi" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. {siteConfig.serviceArea}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
