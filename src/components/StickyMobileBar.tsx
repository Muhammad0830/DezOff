"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const StickyMobileBar = () => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-primary-cta='true']"));
    if (targets.length === 0) {
      setIsVisible(true);
      return;
    }

    const visibilityMap = new Map<Element, boolean>();
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < window.innerHeight;
      visibilityMap.set(el, inView);
    });

    const syncVisibility = () => {
      const anyPrimaryVisible = Array.from(visibilityMap.values()).some(Boolean);
      setIsVisible(!anyPrimaryVisible);
    };

    syncVisibility();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target, entry.isIntersecting);
        });
        syncVisibility();
      },
      { threshold: 0.1 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      role="region"
      aria-label="Tezkor aloqa"
      aria-hidden={!isVisible}
      className={cn(
        "lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out",
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-full opacity-0 pointer-events-none",
      )}
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={siteConfig.telHref}
          tabIndex={isVisible ? 0 : -1}
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-secondary text-secondary-foreground font-bold text-sm shadow-sm active:scale-[0.99] transition-transform"
        >
          <Phone className="w-4 h-4" />
          <span>Qo‘ng‘iroq qilish</span>
        </a>
        <a
          href={siteConfig.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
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
