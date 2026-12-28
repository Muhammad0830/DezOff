import { Button } from "@/components/ui/button";
import { Check, X, Star } from "lucide-react";

const pricingPlans = [
  {
    name: "Oddiy ishlov",
    description: "Sezilarli hidga ega oddiy vosita",
    price: "$15",
    unit: "/ litr",
    features: [
      { text: "Zararkunandalarni samarali yo‘qotish", included: true },
      { text: "Oddiy ishlov berish usuli", included: true },
      { text: "24 soatlik himoya", included: true },
      { text: "Hidsiz vosita", included: false },
      { text: "Uzoq muddatli himoya (30+ kun)", included: false },
      { text: "Bolalar va uy hayvonlari uchun xavfsiz", included: false },
    ],
    highlighted: false,
  },
  {
    name: "Hidsiz ishlov",
    description: "Takomillashtirilgan hidsiz vosita",
    price: "$25",
    unit: "/ litr",
    features: [
      { text: "Zararkunandalarni samarali yo‘qotish", included: true },
      { text: "Professional ishlov berish", included: true },
      { text: "48 soatlik himoya", included: true },
      { text: "Hidsiz vosita", included: true },
      { text: "Uzoq muddatli himoya (30+ kun)", included: false },
      { text: "Bolalar va uy hayvonlari uchun xavfsiz", included: true },
    ],
    highlighted: true,
  },
  {
    name: "Kuchli ta’sirli ishlov",
    description: "Kuchli himoya, hidsiz vosita",
    price: "$40",
    unit: "/ litr",
    features: [
      { text: "Zararkunandalarni kuchli ta’sir bilan yo‘qotish", included: true },
      { text: "Takomillashtirilgan ishlov berish usuli", included: true },
      { text: "72 soatlik himoya", included: true },
      { text: "Hidsiz vosita", included: true },
      { text: "Uzoq muddatli himoya (60+ kun)", included: true },
      { text: "Bolalar va uy hayvonlari uchun xavfsiz", included: true },
    ],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding bg-muted">
      <div className="container-custom mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Narxlar</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ochiq va tushunarli narxlar
          </h2>
          <p className="text-muted-foreground text-lg">
            Ehtiyojingizga mos ishlov turini tanlang. Barcha narxlar bir litr vosita uchun ko‘rsatilgan. Kerakli miqdor hududingiz kattaligiga bog‘liq.
          </p>
        </div>

        {/* Narxlar Cards */}
        <div className="grid xl:grid-cols-3 gap-10 xl:gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-primary text-primary-foreground xl:scale-105 shadow-2xl"
                  : "bg-card border border-border card-elevated"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground whitespace-nowrap px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Star className="w-4 h-4 shrink-0" />
                  Eng ommabop
                </div>
              )}

              <h3 className={`font-serif text-2xl font-bold mb-2 ${plan.highlighted ? "" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.highlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {" "}{plan.unit}
                </span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-secondary" : "text-primary"}`} />
                    ) : (
                      <X className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-primary-foreground/40" : "text-muted-foreground/50"}`} />
                    )}
                    <span className={`text-sm ${
                      feature.included 
                        ? "" 
                        : plan.highlighted 
                          ? "text-primary-foreground/50" 
                          : "text-muted-foreground/50"
                    }`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "hero" : "outline"}
                className="w-full"
                asChild
              >
                <a href="#contact">Buyurtma berish</a>
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto">
          * Yakuniy narx ishlov beriladigan hudud kattaligiga bog‘liq. Bepul baholash va aniq narxni bilish uchun biz bilan bog‘laning.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
