import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfoCard } from "@/components/contact/ContactInfoCard";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Bepul maslahat va buyurtma"
          description="Raqamingizni qoldiring yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling — mutaxassisimiz tezda bog‘lanadi."
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <ContactForm />
          <ContactInfoCard />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
