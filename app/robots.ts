import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      /* /admin is the CMS — password-gated, and no reason to crawl. The
         uploads route stays crawlable: it is how every image on the site is
         served, and blocking it would hide them from image search. */
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
