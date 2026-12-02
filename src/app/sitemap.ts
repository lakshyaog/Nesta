import type { MetadataRoute } from "next";
import { RESIDENCES } from "@/data/residences";
import { SITE_URL } from "@/lib/seo";

// Bump when page content changes.
const LAST_MODIFIED = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...RESIDENCES.map((r) => ({
      url: `${SITE_URL}/residence/${r.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
