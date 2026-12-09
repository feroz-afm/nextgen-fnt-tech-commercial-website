import type { MetadataRoute } from "next";
import { listPosts, listProducts } from "@/lib/data";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/services", "/products", "/configure", "/compare", "/solutions", "/academy", "/projects", "/blog", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
  }));
  const [products, posts] = await Promise.all([listProducts(), listPosts()]);
  return [
    ...pages,
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.createdAt })),
  ];
}
