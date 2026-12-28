import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, formatSom } from "@/data/site";

const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Shaffof xizmat narxlari
          </h2>
          <p className="text-muted-foreground text-base">
            Narx ishlatiladigan vosita turi va litr miqdoriga qarab oldindan kelishiladi.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {siteConfig.pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-card transition-all duration-200 ${
                plan.highlighted
                  ? "border-2 border-primary shadow-lg"
                  : "border border-border card-elevated"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="shrink-0 text-xs font-bold text-primary bg-accent px-3 py-1 rounded-full">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {plan.description}
                </p>

                <div className="mb-6 pb-6 border-b border-border">
                  <span className="font-heading text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                    {formatSom(plan.priceSom)}
                  </span>
                  <span className="text-sm text-muted-foreground font-medium ml-1.5">
                    {plan.unit}
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full rounded-xl h-12 font-bold text-sm"
                asChild
              >
                <a href={siteConfig.telHref} className="inline-flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  Qo‘ng‘iroq qilish
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-muted-foreground text-sm mt-8 max-w-2xl">
          * {siteConfig.pricingNote}
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
