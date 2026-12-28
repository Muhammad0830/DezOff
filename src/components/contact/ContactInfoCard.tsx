import { Phone, Send, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactInfoCard() {
  return (
    <div className="lg:col-span-5 bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm h-full flex flex-col">
      <h3 className="font-heading text-xl font-bold text-foreground mb-2">Aloqa ma’lumotlari</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Tezkor javob olish uchun qo‘ng‘iroq qiling yoki Telegram orqali yozing.
      </p>

      <div className="space-y-3.5">
        <a
          href={siteConfig.telHref}
          className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-border hover:border-primary/40 transition-colors group"
        >
          <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Telefon raqam</p>
            <p className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
              {siteConfig.phoneDisplay}
            </p>
          </div>
        </a>

        <a
          href={siteConfig.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-border hover:border-primary/40 transition-colors group"
        >
          <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
            <Send className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Telegram</p>
            <p className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
              Telegramda yozish
            </p>
          </div>
        </a>

        <div className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-border">
          <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Xizmat hududi</p>
            <p className="font-medium text-sm sm:text-base text-foreground">{siteConfig.serviceArea}</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-border">
          <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Ish vaqti</p>
            <p className="font-medium text-sm sm:text-base text-foreground">{siteConfig.workingHours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
