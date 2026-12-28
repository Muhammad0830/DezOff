import { Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface ContactButtonsProps {
  className?: string;
  size?: "sm" | "lg";
  telegramLabel?: string;
  fullWidth?: boolean;
  onAction?: () => void;
}

export function ContactButtons({
  className,
  size = "lg",
  telegramLabel = "Telegramda yozish",
  fullWidth = false,
  onAction,
}: ContactButtonsProps) {
  const btnHeight = size === "sm" ? "h-10 text-sm" : "h-12 text-sm sm:text-base";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <div className={cn("flex flex-col sm:flex-row gap-3", className)}>
      <Button
        variant="hero"
        size={size}
        className={cn("rounded-xl px-6 font-bold", btnHeight, widthClass)}
        asChild
      >
        <a
          href={siteConfig.telHref}
          onClick={onAction}
          className="inline-flex items-center justify-center gap-2"
        >
          <Phone className="w-4 h-4" />
          Qo‘ng‘iroq qilish
        </a>
      </Button>

      <Button
        variant="outline"
        size={size}
        className={cn(
          "rounded-xl px-6 font-semibold border border-primary/30 text-primary hover:bg-accent hover:text-primary",
          btnHeight,
          widthClass,
        )}
        asChild
      >
        <a
          href={siteConfig.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onAction}
          className="inline-flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          {telegramLabel}
        </a>
      </Button>
    </div>
  );
}
