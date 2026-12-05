import Image from "next/image";
import Link from "next/link";
import { listProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { focusAreas } from "@/lib/focus-areas";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = (await listProducts()).filter((p) => !p.comingSoon).slice(0, 3);

  return (
    <>
      <section className="container-x pt-24 pb-16 text-center">
        <span className="inline-block rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-mute">
          Ideas Into Innovation
        </span>
        <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Turning ideas into <span className="text-gradient">practical technology</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-mute">
          NextGen FNT Tech explores technology, develops new ideas, and builds real solutions in AI, computer vision,
          robotics and software.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/products" className="btn btn-primary">Shop products</Link>
          <Link href="/services" className="btn btn-ghost">Explore services</Link>
        </div>
        <Image
          src="/images/fikron-banner.png"
          alt="Fikron Group banner with NextGen FNT Tech"
          width={960}
          height={421}
          priority
          className="mx-auto mt-16 rounded-3xl border border-white/10 shadow-[0_30px_80px_rgb(0_0_0/0.45)]"
        />
      </section>

      <section className="container-x py-20 text-center">
        <span className="kicker">What we focus on</span>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Four areas, one direction</h2>
        <div className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.slice(0, 4).map((f) => (
            <article key={f.title} className="card">
              <div className="bg-brand mb-5 grid h-12 w-12 place-items-center rounded-2xl font-bold">{f.short}</div>
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-mute">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="kicker">Products</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ready to order</h2>
          </div>
          <Link href="/products" className="btn btn-ghost">View all products</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <Link key={p.id} href={`/products/${p.slug}`} className="card block">
              <span className="text-xs text-mute">{p.category}</span>
              <h3 className="mt-2 text-lg font-bold">{p.name}</h3>
              <p className="mt-2 text-sm text-mute">{p.summary}</p>
              <p className="mt-4 font-semibold">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x py-20">
        <div className="text-center">
          <span className="kicker">Our commercial</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ideas Into Innovation, in 60 seconds</h2>
        </div>
        <div className="mx-auto mt-10 aspect-video max-w-4xl overflow-hidden rounded-3xl border border-white/10">
          <iframe src="/commercial.html" title="NextGen FNT Tech commercial" className="h-full w-full" loading="lazy" />
        </div>
      </section>

      <section className="container-x py-20">
        <div className="bg-brand rounded-[28px] px-8 py-16 text-center shadow-[0_30px_80px_rgb(212_63_217/0.25)]">
          <h2 className="text-3xl font-bold sm:text-4xl">Have an idea worth building?</h2>
          <p className="mt-3 text-white/90">Tell us what you want to create. We will help you shape it into a working solution.</p>
          <Link href="/contact" className="btn mt-8 bg-white text-deep">Request a quote</Link>
        </div>
      </section>
    </>
  );
}
