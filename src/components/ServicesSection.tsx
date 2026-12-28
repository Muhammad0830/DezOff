import { Link } from "react-router-dom";
import { pests } from "@/data/pests";
import { ArrowRight } from "lucide-react";

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding">
      <div className="container-custom mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold mb-4">Xizmatlarimiz</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Zararkunandalarga qarshi kompleks yechimlar
          </h2>
          <p className="text-muted-foreground text-lg">
            Uyingiz yoki biznesingizga xavf tug‘diradigan turli zararkunandalarga qarshi kurashamiz. Kurashish usullarimiz haqida bilish uchun kerakli kartani bosing.
          </p>
        </div>

        {/* Pest Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pests.map((pest) => (
            <Link
              key={pest.id}
              to={`/pest/${pest.id}`}
              className="group bg-card rounded-2xl p-6 card-elevated border border-border hover:border-primary transition-all duration-300"
            >
              <div className="text-5xl mb-4">{pest.icon}</div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {pest.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {pest.shortDescription}
              </p>
              <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                <span>Batafsil</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
