import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ContactButtons } from "@/components/common/ContactButtons";
import { Button } from "@/components/ui/button";

interface PestSidebarProps {
  pestName: string;
}

export function PestSidebar({ pestName }: PestSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div
        data-primary-cta="true"
        className="bg-card border-2 border-primary/25 rounded-2xl p-6 shadow-sm"
      >
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">
          {pestName}: yordam kerakmi?
        </h3>
        <p className="text-muted-foreground text-sm mb-5 leading-relaxed max-w-xl">
          {siteConfig.serviceArea} bo‘ylab bepul maslahat va xona maydoniga mos ishlov berish
          rejasini oling.
        </p>
        <div className="space-y-2.5">
          <ContactButtons
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:max-w-lg lg:max-w-none"
            fullWidth
          />
          <Button
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto lg:w-full rounded-xl text-muted-foreground hover:text-primary"
            asChild
          >
            <Link href="/#contact">Bepul maslahat so‘rash</Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
