import { Award, Users, Clock, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Award, value: "5+", label: "Yillik tajriba" },
  { icon: Users, value: "10,000+", label: "Mamnun mijozlar" },
  { icon: Clock, value: "24/7", label: "Tezkor yordam" },
  { icon: ShieldCheck, value: "100%", label: "Mamnunlik kafolati" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-muted">
      <div className="container-custom mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-primary font-semibold mb-4">Biz haqimizda</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              2019-yildan beri zararkunandalarga qarshi ishonchli hamkoringiz
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              PestGuardPro 5 yildan ortiq vaqt davomida uylar va korxonalarni zararkunandalardan himoya qilib kelmoqda. Malakali mutaxassislarimiz hududingizni zararkunandalardan xoli saqlash uchun zamonaviy texnologiyalar va ekologik vositalardan foydalanadi.
            </p>
            <p className="text-muted-foreground mb-8">
              Har bir zararkunanda muammosi o‘ziga xos ekanini tushunamiz. Shuning uchun ehtiyojlaringizga mos ishlov berish rejasini taklif qilamiz. Turar joylardan tortib tijorat obyektlarigacha — xizmatlarimiz turli zararkunandalarga qarshi kurashni qamrab oladi.
            </p>

            <div className="space-y-4">
              {[
                "Malakali va litsenziyaga ega mutaxassislar",
                "Ekologik va xavfsiz ishlov berish usullari",
                "Barcha xizmatlar uchun kafolat",
                "Bepul tekshiruv va maslahatlar"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 shrink-0 rounded-full bg-primary flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card p-4 sm:p-8 rounded-2xl card-elevated text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
