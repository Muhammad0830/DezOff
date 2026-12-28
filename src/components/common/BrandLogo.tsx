import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  showTagline?: boolean;
  size?: "sm" | "md";
}

export function BrandLogo({ showTagline = false, size = "md" }: BrandLogoProps) {
  const badgeSize = size === "sm" ? "w-8 h-8 rounded-lg" : "w-9 h-9 rounded-xl shadow-sm";
  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  const titleSize = size === "sm" ? "text-base" : "text-xl";

  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5">
      <div className={`${badgeSize} bg-primary flex items-center justify-center shrink-0`}>
        <ShieldCheck className={`${iconSize} text-primary-foreground`} />
      </div>
      <div>
        <span className={`block font-heading font-extrabold ${titleSize} tracking-tight text-foreground leading-tight`}>
          {siteConfig.name}
        </span>
        {showTagline && (
          <span className="block text-xs text-muted-foreground">{siteConfig.tagline}</span>
        )}
      </div>
    </Link>
  );
}
