"use client";

import { useState } from "react";
import { Phone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { siteConfig } from "@/data/site";
import { LEAD_LIMITS, normalizeUzbekPhone } from "@/lib/lead-validation";

const INITIAL_FORM = { name: "", phone: "", message: "", honeypot: "" };

export function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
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

      const data: { ok?: boolean } = await response.json().catch(() => ({}));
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
      setFormData(INITIAL_FORM);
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
    <div className="lg:col-span-7 bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-sm h-full flex flex-col">
      <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col gap-5">
        {/* Hidden honeypot field for spam bots (uses HTML hidden so flex gap does not add spacing) */}
        <div hidden aria-hidden="true">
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

        <div className="flex-1 flex flex-col">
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
            className="min-h-[120px] flex-1 rounded-xl resize-none"
          />
        </div>

        <Button
          type="submit"
          variant="hero"
          size="lg"
          disabled={isSubmitting}
          className="w-full h-12 rounded-xl font-bold text-sm sm:text-base mt-auto"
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
  );
}
