"use client";

import { useState } from "react";
import { Phone, Send, MapPin, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { siteConfig } from "@/data/site";
import { LEAD_LIMITS, normalizeUzbekPhone } from "@/lib/lead-validation";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
    honeypot: "",
  });
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "phone" && phoneError) setPhoneError(null);
    if (name === "name" && nameError) setNameError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    if (trimmedName.length < 2) {
      setNameError("Iltimos, ismingizni kiriting.");
      return;
    }

    const normalizedPhone = normalizeUzbekPhone(formData.phone);
    if (!normalizedPhone) {
      setPhoneError(`Raqamni +998 formatida kiriting (masalan: ${siteConfig.phoneDisplay}).`);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: normalizedPhone,
          message: formData.message.trim(),
          honeypot: formData.honeypot,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });

      const data: { ok?: boolean; error?: string } = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        toast({
          variant: "destructive",
          title: "So‘rov yuborilmadi",
          description: `Iltimos, qo‘ng‘iroq qiling: ${siteConfig.phoneDisplay}`,
        });
        return;
      }

      toast({
        title: "So‘rovingiz qabul qilindi!",
        description: "Mutaxassisimiz tez orada siz bilan bog‘lanadi.",
      });

      setFormData({ name: "", phone: "", message: "", honeypot: "" });
    } catch {
      toast({
        variant: "destructive",
        title: "Tarmoq xatoligi",
        description: `Iltimos, qo‘ng‘iroq qiling: ${siteConfig.phoneDisplay}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Bepul maslahat va buyurtma
          </h2>
          <p className="text-muted-foreground text-base">
            Raqamingizni qoldiring yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling — mutaxassisimiz tezda
            bog‘lanadi.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-honeypot">Kompaniya</label>
                <input
                  id="contact-honeypot"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-foreground mb-2">
                  Ism <span className="text-destructive">*</span>
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={LEAD_LIMITS.nameMax}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ismingizni kiriting"
                  required
                  aria-invalid={Boolean(nameError)}
                  className="h-12 rounded-xl"
                />
                {nameError && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-semibold text-foreground mb-2">
                  Telefon <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={LEAD_LIMITS.phoneMax}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={siteConfig.phoneDisplay}
                    required
                    aria-invalid={Boolean(phoneError)}
                    className="h-12 pl-10 rounded-xl"
                  />
                </div>
                {phoneError && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-destructive">
                    {phoneError}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-foreground mb-2">
                  Savolingiz <span className="text-muted-foreground font-normal">(ixtiyoriy)</span>
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  maxLength={LEAD_LIMITS.messageMax}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Xona maydoni yoki qaysi zararkunanda bezovta qilayotganini yozing"
                  className="min-h-[120px] rounded-xl resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                disabled={isSubmitting}
                className="w-full h-12 rounded-xl font-bold text-sm sm:text-base"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Yuborilmoqda...
                  </>
                ) : (
                  "So‘rov yuborish"
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info Card */}
          <div className="lg:col-span-5 bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm">
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">
              Aloqa ma’lumotlari
            </h3>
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
                  <p className="font-medium text-sm sm:text-base text-foreground">
                    {siteConfig.serviceArea}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 rounded-xl bg-surface border border-border">
                <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Ish vaqti</p>
                  <p className="font-medium text-sm sm:text-base text-foreground">
                    {siteConfig.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
