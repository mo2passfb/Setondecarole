import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().toString().replace(/\/$/, "");
  return ["fr", "en"].map((locale) => ({
    url: new URL(`/${locale}`, base).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "fr" ? 1 : 0.9,
    alternates: {
      languages: {
        fr: new URL("/fr", base).toString(),
        en: new URL("/en", base).toString(),
      },
    },
  }));
}
