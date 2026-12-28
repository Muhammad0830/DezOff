import { Link } from "react-router-dom";
import { Shield, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom mx-auto section-padding px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-serif font-bold text-xl">
                PestGuard<span className="text-primary">Pro</span>
              </span>
            </Link>
            <p className="text-background/70 mb-6">
              5 yildan ortiq vaqt davomida uylar va korxonalarni zararkunandalardan himoya qiluvchi professional xizmatlar.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Tezkor havolalar */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Tezkor havolalar</h4>
            <ul className="space-y-3">
              <li><a href="/#about" className="text-background/70 hover:text-primary transition-colors">Biz haqimizda</a></li>
              <li><a href="/#services" className="text-background/70 hover:text-primary transition-colors">Xizmatlarimiz</a></li>
              <li><a href="/#pricing" className="text-background/70 hover:text-primary transition-colors">Narxlar</a></li>
              <li><a href="/#contact" className="text-background/70 hover:text-primary transition-colors">Aloqa</a></li>
            </ul>
          </div>

          {/* Xizmatlar */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Xizmatlar</h4>
            <ul className="space-y-3">
              <li><Link to="/pest/flies" className="text-background/70 hover:text-primary transition-colors">Pashshalarga qarshi kurash</Link></li>
              <li><Link to="/pest/mosquitoes" className="text-background/70 hover:text-primary transition-colors">Chivinlarga qarshi kurash</Link></li>
              <li><Link to="/pest/mice" className="text-background/70 hover:text-primary transition-colors">Kemiruvchilarga qarshi kurash</Link></li>
              <li><Link to="/pest/scorpions" className="text-background/70 hover:text-primary transition-colors">Chayonlarga qarshi kurash</Link></li>
            </ul>
          </div>

          {/* Aloqa */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Biz bilan bog‘laning</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-background/70">Telefon</p>
                  <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-background/70">Elektron pochta</p>
                  <a href="mailto:info@pestguardpro.com" className="hover:text-primary transition-colors">info@pestguardpro.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-background/70">Manzil</p>
                  <p>Pest Control ko‘chasi, 123, shahar</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} PestGuardPro. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
