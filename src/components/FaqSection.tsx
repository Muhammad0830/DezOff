import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/data/site";

const faqs = [
  {
    question: "Ishlov berish qancha vaqt oladi?",
    answer:
      "Standart 2–3 xonali kvartirani tozalash odatda 30 dan 50 daqiqagacha davom etadi. Ofis, hovli va katta maydonli obyektlar maydoniga qarab baholanadi.",
  },
  {
    question: "Hidsiz vosita bolalar va uy hayvonlari uchun xavfsizmi?",
    answer:
      "Ishlov berish paytida bolalar va uy hayvonlari xonada bo‘lmasligi kerak. Mutaxassis ko‘rsatgan vaqt davomida shamollatilgandan so‘ng xonadan odatdagidek foydalanish mumkin.",
  },
  {
    question: "Mutaxassis kelishidan oldin uyni tayyorlash kerakmi?",
    answer:
      "Oziq-ovqat mahsulotlari va ochiq idish-tovoqlarni yopib yoki shkaflarga olib qo‘yish, shuningdek devor chetlariga kirish imkoniyatini yaratish kifoya. Batafsil tavsiyalarni qo‘ng‘iroq paytida tushuntiramiz.",
  },
  {
    question: "Ishlov berilgandan keyin xonaga qachon kirish mumkin?",
    answer:
      "Tanlangan vosita turiga qarab odatda 40 daqiqadan 2–3 soatgacha shamollatish tavsiya etiladi. Mutaxassis ishlov yakunida aniq vaqtni aytib beradi.",
  },
  {
    question: "Toshkentning barcha tumanlariga borasizlarmi?",
    answer: `Ha, ${siteConfig.serviceArea}ning barcha tumanlari bo‘ylab ${siteConfig.workingHours.toLowerCase()} xizmat ko‘rsatamiz.`,
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
              Ko‘p beriladigan savollar
            </h2>
            <p className="text-muted-foreground text-base">
              Xizmat tartibi va xavfsizlik bo‘yicha asosiy ma’lumotlar.
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="bg-card border border-border rounded-2xl px-6 data-[state=open]:border-primary/40 transition-colors"
              >
                <AccordionTrigger className="text-left font-heading font-bold text-base text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
