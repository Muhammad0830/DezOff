import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pests } from "@/data/pests";
import { siteConfig } from "@/data/site";
import { PestHero } from "@/components/pest/PestHero";
import { PestContent } from "@/components/pest/PestContent";
import { PestSidebar } from "@/components/pest/PestSidebar";
import { OtherPestsSection } from "@/components/pest/OtherPestsSection";

interface PestDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return pests.map((pest) => ({ id: pest.id }));
}

export async function generateMetadata({ params }: PestDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const pest = pests.find((p) => p.id === id);

  if (!pest) {
    return { title: "Zararkunanda topilmadi" };
  }

  return {
    title: `${pest.name}ga qarshi kurash Toshkentda`,
    description: `${pest.shortDescription} ${siteConfig.serviceArea} bo‘ylab professional dezinfeksiya — ${siteConfig.name}.`,
  };
}

export default async function PestDetailPage({ params }: PestDetailPageProps) {
  const { id } = await params;
  const pest = pests.find((p) => p.id === id);

  if (!pest) {
    notFound();
  }

  const otherPests = pests.filter((p) => p.id !== id).slice(0, 4);

  return (
    <main>
      <PestHero pest={pest} />
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start">
            <PestContent pest={pest} />
            <PestSidebar pestName={pest.name} />
          </div>
        </div>
      </section>
      <OtherPestsSection pests={otherPests} />
    </main>
  );
}
