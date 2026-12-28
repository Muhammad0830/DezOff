import { AlertTriangle, Search, Shield, Syringe, CheckCircle2 } from "lucide-react";
import type { Pest } from "@/data/pests";

interface PestContentProps {
  pest: Pest;
}

export function PestContent({ pest }: PestContentProps) {
  return (
    <div className="lg:col-span-2 space-y-10">
      <div>
        <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Umumiy ma’lumot</h2>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          {pest.fullDescription}
        </p>
      </div>

      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 sm:p-7">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Salomatlik va xavfsizlikka tahdidlar
          </h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3.5">
          {pest.dangers.map((danger, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base">
              <span className="w-2 h-2 rounded-full bg-destructive mt-2 shrink-0" />
              <span className="text-foreground">{danger}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
            <Search className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Zararkunandalar mavjudligi belgilari
          </h2>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3.5">
          {pest.signs.map((sign, index) => (
            <li key={index} className="flex items-start gap-3 bg-surface border border-border p-4 rounded-2xl">
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">
                {index + 1}
              </span>
              <span className="text-sm sm:text-base text-foreground">{sign}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Oldini olish bo‘yicha tavsiyalar
          </h2>
        </div>
        <ul className="space-y-3">
          {pest.prevention.map((tip, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-foreground">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-surface border border-primary/20 rounded-2xl p-6 sm:p-7">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-accent flex items-center justify-center">
            <Syringe className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            Bizning kurashish usulimiz
          </h2>
        </div>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          {pest.treatment}
        </p>
      </div>
    </div>
  );
}
