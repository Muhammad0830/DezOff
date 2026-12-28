import { Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

const StickyMobileBar = () => {
  return (
    <div
      role="region"
      aria-label="Tezkor aloqa"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={siteConfig.telHref}
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-secondary text-secondary-foreground font-bold text-sm shadow-sm active:scale-[0.99] transition-transform"
        >
          <Phone className="w-4 h-4" />
          <span>Qo‘ng‘iroq qilish</span>
        </a>
        <a
          href={siteConfig.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-primary/35 bg-background text-primary font-semibold text-sm active:scale-[0.99] transition-transform"
        >
          <Send className="w-4 h-4" />
          <span>Telegram</span>
        </a>
      </div>
    </div>
  );
};

export default StickyMobileBar;
