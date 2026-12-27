import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog-posts";

const BASE_URL = "https://anuj4u.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/work", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/work/podcasts", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work/long-form", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work/demo-videos", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work/short-form", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work/thumbnails", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/work/case-studies", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/reels", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/free-tools", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/youtube-funnel", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/linkedin-funnel", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/linkedin-funnel-system", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/reel-hooks", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/ad-roi-calculator", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/testimonials", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/book", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date + "T00:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
