import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/cart/add-to-cart";
import { ProductViewer } from "@/components/showcase/product-viewer";
import { modelForProduct } from "@/components/showcase/showcase-data";
import { compareDetails } from "@/lib/content";
import { getProduct, listProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.summary } : { title: "Product not found" };
}

const faqs = [
  { q: "How do I pay?", a: "Cash on delivery. We call you to confirm the order and delivery charge before sending it." },
  { q: "How long does delivery take?", a: "Usually a few working days inside Bangladesh. We confirm the date when we call you." },
  { q: "Can I get help setting it up?", a: "Yes. Every robot comes with a guide, and you can add a training session with our team." },
  { q: "Do you supply schools and institutions?", a: "Yes, we give quotes for bulk orders, lab setup and workshops. Use the contact form." },
];

function Section({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-white/10 py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
        {title}
        <span className="text-mute transition group-open:rotate-45">+</span>
      </summary>
      <div className="mt-4 text-sm text-mute">{children}</div>
    </details>
  );
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const model = modelForProduct(product.slug);
  const details = model ? compareDetails[model.id] : undefined;
  const quoteOnly = product.price === null;
  const outOfStock = !product.comingSoon && !quoteOnly && product.stock <= 0;
  const related = (await listProducts()).filter((p) => p.id !== product.id && !p.comingSoon).slice(0, 3);

  return (
    <>
      <section className="container-x grid gap-12 py-16 md:grid-cols-2">
        <div className="md:sticky md:top-24 md:self-start">
          {model ? (
            <ProductViewer modelId={model.id} />
          ) : (
            <div className="grid aspect-square place-items-center overflow-hidden rounded-3xl border border-dashed border-white/20 bg-[#11122e]/70 backdrop-blur-md text-mute">
              {product.image ? <img src={product.image} alt={product.name} className="h-full w-full object-cover" /> : "Product photo"}
            </div>
          )}
        </div>

        <div>
          <Link href="/products" className="text-sm text-mute hover:text-white">← All products</Link>
          <p className="mt-6 text-sm text-pink">{product.category}</p>
          <h1 className="mt-2 text-4xl font-extrabold">{product.name}</h1>
          <p className="mt-4 text-lg text-mute">{product.summary}</p>

          {model && (
            <div className="mt-6 flex flex-wrap gap-2">
              {model.specs.map((s) => (
                <span key={s.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm">
                  <strong>{s.value}</strong> <span className="text-mute">{s.label}</span>
                </span>
              ))}
            </div>
          )}

          <p className="mt-6 text-3xl font-bold">{formatPrice(product.price)}</p>
          {!quoteOnly && !product.comingSoon && (
            <p className="mt-1 text-sm text-mute">{outOfStock ? "Out of stock" : `${product.stock} in stock`}</p>
          )}

          <div className="mt-8 grid gap-3">
            {quoteOnly && !product.comingSoon ? (
              <Link href={`/contact?type=quote&product=${product.slug}`} className="btn btn-primary justify-self-start">Request a quote</Link>
            ) : outOfStock ? (
              <Link href={`/contact?product=${product.slug}`} className="btn btn-ghost justify-self-start">Ask about availability</Link>
            ) : (
              <AddToCart
                disabled={product.comingSoon}
                product={{ productId: product.id, slug: product.slug, name: product.name, price: product.price }}
              />
            )}
            {model && !product.comingSoon && !outOfStock && (
              <Link href={`/configure?model=${model.id}`} className="btn btn-ghost justify-self-start">
                Customise colour &amp; add-ons in 3D →
              </Link>
            )}
          </div>

          <ul className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-[#11122e]/70 backdrop-blur-md p-5 text-sm sm:grid-cols-3">
            <li><strong className="block">Cash on delivery</strong><span className="text-mute">Pay when it arrives</span></li>
            <li><strong className="block">Nationwide delivery</strong><span className="text-mute">Confirmed by phone</span></li>
            <li><strong className="block">Local support</strong><span className="text-mute">Setup help from our team</span></li>
          </ul>

          <div className="mt-6">
            <Section title="Overview" open>
              <p className="whitespace-pre-line">{product.description || product.summary}</p>
            </Section>
            {details && (
              <Section title="Specifications">
                <dl className="grid gap-2">
                  {Object.entries(details).map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[140px_1fr] gap-3">
                      <dt>{k}</dt>
                      <dd className="text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs">Sample specs.</p>
              </Section>
            )}
            {model && (
              <Section title="In the box">
                <ul className="grid gap-1">
                  <li>• {model.name}, assembled and tested</li>
                  <li>• Rechargeable battery and charger</li>
                  <li>• USB programming cable</li>
                  <li>• Quick-start guide and sample code</li>
                </ul>
                <p className="mt-3">Optional extras: {model.addons.map((a) => a.label).join(", ")}.</p>
              </Section>
            )}
            <Section title="FAQ">
              <dl className="grid gap-4">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <dt className="font-semibold text-white">{f.q}</dt>
                    <dd className="mt-1">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x pb-16">
          <h2 className="text-2xl font-bold">You may also like</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="card block">
                <span className="text-xs text-mute">{p.category}</span>
                <h3 className="mt-1 text-lg font-bold">{p.name}</h3>
                <p className="mt-2 text-sm text-mute">{p.summary}</p>
                <p className="mt-4 font-semibold">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
