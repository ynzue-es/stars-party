import type { MetadataRoute } from "next";

export const dynamic = "force-static";

import { ARTICLES } from "@/lib/blog";
import { FONCTIONNALITES } from "@/lib/fonctionnalites";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/fonctionnalites` },
    ...FONCTIONNALITES.map((f) => ({ url: `${SITE_URL}/fonctionnalites/${f.slug}` })),
    { url: `${SITE_URL}/blog` },
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: a.date })),
  ];
}
