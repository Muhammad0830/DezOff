import Link from "next/link";
import type { Pest } from "@/data/pests";
import { siteConfig } from "@/data/site";
import { PestIcon } from "@/components/PestIcon";
import { ContactButtons } from "@/components/common/ContactButtons";
import { Button } from "@/components/ui/button";

interface PestSidebarProps {
  pestName: string;
  otherPests: Pest[];
}

export function PestSidebar({ pestName, otherPests }: PestSidebarProps) {
  return (
    <aside className="space-y-8">
      <div className="bg-card border-2 border-primary/25 rounded-2xl p-6 shadow-sm lg:sticky lg:top-28">
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">
          {pestName}: yordam kerakmi?
        </h3>
        <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
          {siteConfig.serviceArea} bo‘ylab bepul maslahat va xona maydoniga mos ishlov berish
          rejasini oling.
        </p>
        <div className="space-y-2.5">
          <ContactButtons className="flex-col sm:flex-col gap-2.5" fullWidth />
          <Button
            variant="ghost"
            size="sm"
            className="w-full rounded-xl text-muted-foreground hover:text-primary"
            asChild
          >
            <Link href="/#contact">Bepul maslahat so‘rash</Link>
          </Button>
        </div>
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold text-foreground mb-4">Boshqa xizmatlar</h3>
        <div className="space-y-3">
          {otherPests.map((p) => (
            <Link
              key={p.id}
              href={`/pest/${p.id}`}
              className="flex items-center gap-3.5 p-4 bg-card rounded-2xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center shrink-0">
                <PestIcon id={p.id} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                  {p.name}
                </h4>
                <p className="text-muted-foreground text-xs line-clamp-1">{p.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
