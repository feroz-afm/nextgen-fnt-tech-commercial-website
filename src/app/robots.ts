import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Admin and the earlier shop pages (kept in code, not part of the company site) are not indexed. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/order", "/checkout", "/cart", "/track", "/products", "/configure", "/compare", "/solutions", "/academy"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
