import type { MetadataRoute } from "next";
import { pests } from "@/data/pests";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pestRoutes: MetadataRoute.Sitemap = pests.map((pest) => ({
    url: `${siteConfig.siteUrl}/pest/${pest.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...pestRoutes,
  ];
}
