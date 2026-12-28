"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Xabar yuborildi!",
      description: "24 soat ichida siz bilan bog‘lanamiz.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    { icon: Phone, title: "Telefon", value: "(123) 456-7890", href: "tel:+1234567890" },
    { icon: Mail, title: "Elektron pochta", value: "info@pestguardpro.com", href: "mailto:info@pestguardpro.com" },
    { icon: MapPin, title: "Manzil", value: "Pest Control ko‘chasi, 123, shahar, viloyat, 12345", href: "#" },
    { icon: Clock, title: "Ish vaqti", value: "Du–Shan: 08:00–20:00, Yak: faqat shoshilinch xizmat", href: "#" },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Biz bilan bog‘laning</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Bepul tekshiruvga buyurtma bering
          </h2>
          <p className="text-muted-foreground text-lg">
            Hududingizni zararkunandalardan tozalashga tayyormisiz? Bepul maslahat va sizga mos ishlov berish rejasi uchun bugunoq biz bilan bog‘laning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Aloqa Info */}
          <div>
            <div className="bg-primary rounded-2xl p-6 sm:p-8 text-primary-foreground mb-8">
              <h3 className="font-serif text-2xl font-bold mb-6">Aloqa ma’lumotlari</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 break-words">
                      <p className="text-primary-foreground/70 text-sm">{item.title}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-accent rounded-2xl p-6">
              <h4 className="font-serif text-lg font-bold text-foreground mb-2">
                🚨 Shoshilinch yordam xizmati
              </h4>
              <p className="text-muted-foreground text-sm">
                Zararkunandalar bilan bog‘liq shoshilinch muammomi? Tezkor vaziyatlar uchun 24/7 xizmat ko‘rsatamiz. 
                Darhol ushbu raqamga qo‘ng‘iroq qiling: <a href="tel:+1234567890" className="text-primary font-semibold">(123) 456-7890</a>
              </p>
            </div>
          </div>

          {/* Aloqa Form */}
          <div className="bg-card rounded-2xl p-6 sm:p-8 border border-border card-elevated">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Bizga xabar yozing</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Ism va familiya *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ism va familiyangiz"
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Telefon raqami
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(123) 456-7890"
                    className="h-12"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Elektron pochta *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ism@example.com"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Xabar *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Zararkunandalar bilan bog‘liq muammoingizni yozing yoki savol bering..."
                  required
                  className="min-h-[150px] resize-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Yuborilmoqda..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Xabar yuborish
                  </>
                )}
              </Button>

              <p className="text-center text-muted-foreground text-sm">
                Xabar yuborish orqali foydalanish shartlari va maxfiylik siyosatiga rozilik bildirasiz.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
