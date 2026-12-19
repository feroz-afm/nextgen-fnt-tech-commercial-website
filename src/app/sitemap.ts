import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/data";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

/** Public pages of the company site, plus every published news post. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/services", "/technologies", "/projects", "/founders", "/news", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const posts = await listPosts();
  return [...pages, ...posts.map((p) => ({ url: `${site.url}/news/${p.slug}`, lastModified: p.createdAt }))];
}
