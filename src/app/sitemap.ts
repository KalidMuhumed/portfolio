import type { MetadataRoute } from "next";

const SITE = "https://www.kalidmuhumed.se";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, priority: 1 },
    { url: `${SITE}/about`, priority: 0.8 },
    { url: `${SITE}/privacy`, priority: 0.3 },
  ];
}
