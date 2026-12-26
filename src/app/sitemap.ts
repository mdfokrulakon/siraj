import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((l) => ({ url: `${siteUrl}/${l}` }));
}
