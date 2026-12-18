import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { listProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Products" };
export const dynamic = "force-dynamic";

/**
 * Product catalog. `?q=` searches name and summary, `?category=` filters.
 * Data comes from the database, or sample products when there is none.
 */
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const all = await listProducts();
  const categories = Array.from(new Set(all.map((p) => p.category)));
  const query = q?.trim().toLowerCase() ?? "";
  const products = all.filter(
    (p) =>
      (!category || p.category === category) &&
      (!query || p.name.toLowerCase().includes(query) || p.summary.toLowerCase().includes(query)),
  );

  return (
    <>
      <PageHero
        kicker="Products"
        title={<>Built to <span className="text-gradient">order</span></>}
        lead="Browse our products, add them to your cart, and check out with cash on delivery."
      />

      <section className="container-x">
        <form className="flex flex-wrap items-center gap-3" action="/products">
          <input name="q" defaultValue={q} placeholder="Search products" className="max-w-xs" />
          {category && <input type="hidden" name="category" value={category} />}
          <button className="btn btn-ghost py-2.5">Search</button>
        </form>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-full border px-4 py-1.5 text-sm ${!category ? "border-pink text-white" : "border-white/10 text-mute"}`}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              href={`/products?category=${encodeURIComponent(c)}`}
              className={`rounded-full border px-4 py-1.5 text-sm ${category === c ? "border-pink text-white" : "border-white/10 text-mute"}`}
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.length === 0 && <p className="text-mute">No products match your search.</p>}
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="card block">
            <div className="mb-5 grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#101827]/70 backdrop-blur-md text-sm text-mute">
              {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover" /> : "Product photo"}
            </div>
            <span className="text-xs text-mute">{p.category}</span>
            <h3 className="mt-1 text-lg font-bold">{p.name}</h3>
            <p className="mt-2 text-sm text-mute">{p.summary}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold">{formatPrice(p.price)}</span>
              {p.comingSoon ? (
                <span className="rounded-full border border-org px-3 py-1 text-xs text-org">Coming soon</span>
              ) : (
                <span className="text-sm text-pink">View →</span>
              )}
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
