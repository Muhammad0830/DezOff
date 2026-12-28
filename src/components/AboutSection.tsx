import { ShieldCheck, Wind, Wallet, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Sifatli vositalar",
    description:
      "Har bir zararkunanda turiga mos, sinalgan va samarali preparatlar qo‘llaniladi.",
  },
  {
    icon: Wind,
    title: "Hidsiz va dog‘siz",
    description:
      "Mebel, gilam va devor qoplamalariga zarar yetkazmaydigan toza purkash usuli.",
  },
  {
    icon: Wallet,
    title: "Shaffof narx",
    description:
      "Ish boshlanishidan oldin aniq litr va narx hisoblab beriladi, yashirin to‘lovlar yo‘q.",
  },
  {
    icon: Clock,
    title: "24/7 qulay vaqtda kelish",
    description:
      "Toshkentning barcha tumanlariga dam olish kunlarisiz, kelishilgan soatda yetib boramiz.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
            Nega aynan {siteConfig.name}?
          </h2>
          <p className="text-muted-foreground text-base">
            Har bir chaqiruvda tartibli ish, xavfsiz vositalar va ochiq muloqotga tayanamiz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="bg-card rounded-2xl p-6 border border-border card-elevated"
            >
              <div className="w-11 h-11 rounded-xl bg-accent text-primary flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-foreground mb-2">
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

export default AboutSection;
