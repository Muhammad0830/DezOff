import { Button } from "@/components/ui/button";
import { Shield, CheckCircle, Phone } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative mt-16 md:mt-20 gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="container-custom mx-auto w-full px-6 sm:px-8 pt-10 pb-20 sm:pt-12 sm:pb-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 items-center">
          {/* Content */}
          <div className="min-w-0 text-primary-foreground">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full mb-6 animate-fade-up">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">10 000 dan ortiq mijoz ishonchi</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-4xl xl:text-5xl font-bold mb-6 leading-tight break-words animate-fade-up" style={{ animationDelay: "0.1s" }}>
              Professional dezinfeksiya va zararkunandalarga qarshi xizmatlar
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Uyingiz va biznesingizni zararli hasharotlardan himoya qiling. Malakali mutaxassislarimiz uzoq muddatli natija uchun ekologik vositalardan foydalanadi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="lg" asChild>
                <a href="#contact">Bepul tekshiruv</a>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="tel:+1234567890" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Qo‘ng‘iroq qiling
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-4 text-primary-foreground animate-fade-up" style={{ animationDelay: "0.4s" }}>
              {[
                "24/7 tezkor xizmat",
                "Ekologik vositalar",
                "Litsenziya va sug‘urta"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 rounded-lg bg-primary-foreground/10 px-3 py-2">
                  <CheckCircle className="w-5 h-5 shrink-0 text-secondary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image/Stats */}
          <div className="relative min-w-0 pt-4 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <div className="relative bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-4 pt-10 sm:p-6 sm:pt-10 border border-primary-foreground/20">
              <div className="grid grid-cols-2 gap-4">
                <div className="min-w-0 text-center px-3 py-6 sm:px-4 bg-primary-foreground/10 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">5+</div>
                  <p className="text-primary-foreground/80 text-sm">Yillik tajriba</p>
                </div>
                <div className="min-w-0 text-center px-3 py-6 sm:px-4 bg-primary-foreground/10 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">10 ming+</div>
                  <p className="text-primary-foreground/80 text-sm">Mamnun mijozlar</p>
                </div>
                <div className="min-w-0 text-center px-3 py-6 sm:px-4 bg-primary-foreground/10 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">98%</div>
                  <p className="text-primary-foreground/80 text-sm">Muvaffaqiyat darajasi</p>
                </div>
                <div className="min-w-0 text-center px-3 py-6 sm:px-4 bg-primary-foreground/10 rounded-2xl">
                  <div className="text-3xl sm:text-4xl font-bold text-secondary mb-2">24/7</div>
                  <p className="text-primary-foreground/80 text-sm">Yordam xizmati</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 right-4 sm:right-6 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                🛡️ Malakali mutaxassislar
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12">
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
