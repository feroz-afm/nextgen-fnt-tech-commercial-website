import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/cart/add-to-cart";
import { getProduct } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.summary } : { title: "Product not found" };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const quoteOnly = product.price === null;
  const outOfStock = !product.comingSoon && !quoteOnly && product.stock <= 0;

  return (
    <section className="container-x grid gap-12 py-16 md:grid-cols-2">
      <div className="grid aspect-square place-items-center overflow-hidden rounded-3xl border border-dashed border-white/20 bg-white/[0.03] text-mute">
        {product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-cover" /> : "Product photo"}
      </div>
      <div>
        <Link href="/products" className="text-sm text-mute hover:text-white">← All products</Link>
        <p className="mt-6 text-sm text-pink">{product.category}</p>
        <h1 className="mt-2 text-4xl font-extrabold">{product.name}</h1>
        <p className="mt-4 text-lg text-mute">{product.summary}</p>
        <p className="mt-6 text-3xl font-bold">{formatPrice(product.price)}</p>
        {!quoteOnly && !product.comingSoon && (
          <p className="mt-1 text-sm text-mute">{outOfStock ? "Out of stock" : `${product.stock} in stock`}</p>
        )}

        <div className="mt-8">
          {quoteOnly && !product.comingSoon ? (
            <Link href={`/contact?type=quote&product=${product.slug}`} className="btn btn-primary">Request a quote</Link>
          ) : outOfStock ? (
            <Link href={`/contact?product=${product.slug}`} className="btn btn-ghost">Ask about availability</Link>
          ) : (
            <AddToCart
              disabled={product.comingSoon}
              product={{ productId: product.id, slug: product.slug, name: product.name, price: product.price }}
            />
          )}
        </div>

        <div className="mt-10 whitespace-pre-line border-t border-white/10 pt-8 text-mute">{product.description}</div>
        <p className="mt-8 text-sm text-mute">Payment: cash on delivery. Online payment is coming soon.</p>
      </div>
    </section>
  );
}
