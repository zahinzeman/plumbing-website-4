import type { MetadataRoute } from "next";
import { SITE_CONTENT } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, priority: 1 },
    { url: `${base}/blogs`, lastModified: now, priority: 0.8 },
    { url: `${base}/privacy-policy`, lastModified: now, priority: 0.3 },
    { url: `${base}/terms-and-conditions`, lastModified: now, priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = [
    ...SITE_CONTENT.services.cards,
    ...SITE_CONTENT.services.footerExtras,
  ].map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = SITE_CONTENT.blog.posts.map((p) => ({
    url: `${base}/blogs/${p.slug}`,
    lastModified: now,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
