import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-surface px-4 pt-24 pb-16">
      <div className="text-center max-w-md">
        <h1 className="font-heading mb-3 text-6xl font-extrabold text-primary">404</h1>
        <p className="mb-8 text-lg text-muted-foreground">Sahifa topilmadi</p>
        <Button variant="hero" size="lg" className="rounded-xl font-bold" asChild>
          <Link href="/">Bosh sahifaga qaytish</Link>
        </Button>
      </div>
    </main>
  );
}
