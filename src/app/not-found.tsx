import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-6">
      <div className="text-center">
        <h1 className="font-serif mb-4 text-5xl font-bold text-foreground">404</h1>
        <p className="mb-8 text-xl text-muted-foreground">Sahifa topilmadi</p>
        <Button asChild>
          <Link href="/">Bosh sahifaga qaytish</Link>
        </Button>
      </div>
    </div>
  );
}
