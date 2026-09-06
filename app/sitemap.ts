import type { MetadataRoute } from "next"
import { PROJECTS } from "@/lib/projects"
import { ROUTES, SITE_URL } from "@/lib/site"

/**
 * Every indexable route, including one entry per case study. The case studies
 * are generated from the same list that renders them, so a new project is in
 * the sitemap the moment it exists.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    ...ROUTES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
