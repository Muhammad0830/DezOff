import { PhoneCall, ClipboardCheck, SprayCan } from "lucide-react";

const steps = [
  {
    step: "1-qadam",
    icon: PhoneCall,
    title: "Qo‘ng‘iroq qiling",
    description:
      "Telefon yoki Telegram orqali muammoni tushuntiring va o‘zingizga qulay vaqtni belgilang.",
  },
  {
    step: "2-qadam",
    icon: ClipboardCheck,
    title: "Mutaxassis keladi va baholaydi",
    description:
      "Usta manzilga yetib kelib, xona maydoni, zararkunanda turi va kerakli vositani aniq belgilaydi.",
  },
  {
    step: "3-qadam",
    icon: SprayCan,
    title: "Ishlov beriladi",
    description:
      "Zamonaviy uskunalar yordamida barcha burchak va yoriqlarga xavfsiz dezinfeksiya o‘tkaziladi.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="process" className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Ish jarayoni qanday kechadi
          </h2>
          <p className="text-muted-foreground text-base">
            Ortiqcha kutishsiz, uchta oddiy bosqichda xonadoningizni tartibga keltiramiz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-card rounded-2xl p-6 border border-border card-elevated"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-primary bg-accent px-3 py-1 rounded-full">
                  {item.step}
                </span>
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
