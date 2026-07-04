import type { MetadataRoute } from "next";
import { calculators, domainOrder } from "@/lib/calculators";

const BASE_URL = "https://calcverse.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const domainPages = domainOrder.map((domain) => ({
    url: `${BASE_URL}/${domain}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const calculatorPages = calculators.map((c) => ({
    url: `${BASE_URL}/${c.domain}/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    ...domainPages,
    ...calculatorPages,
  ];
}
