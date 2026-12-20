import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/lib/services-data";
import { AREAS } from "@/lib/areas-data";
import { BLOG_POSTS, CASE_STUDIES } from "@/lib/content-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/about/director",
    "/about/team",
    "/about/why-choose-us",
    "/services",
    "/projects",
    "/case-studies",
    "/process",
    "/pricing",
    "/quote",
    "/areas",
    "/inspiration",
    "/blog",
    "/reviews",
    "/faq",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/services" || route === "/quote" ? 0.9 : 0.7,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const areaRoutes = AREAS.map((a) => ({
    url: `${baseUrl}/areas/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseRoutes = CASE_STUDIES.map((c) => ({
    url: `${baseUrl}/case-studies/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = BLOG_POSTS.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes, ...caseRoutes, ...blogRoutes];
}
