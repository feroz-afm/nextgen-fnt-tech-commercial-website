import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { focusAreas } from "@/lib/focus-areas";

export const metadata: Metadata = { title: "Services" };

/** Services page: one card per focus area from `lib/focus-areas.ts`, with a quote call to action. */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title={<>What we <span className="text-gradient">build</span></>}
        lead="From research to working systems. Here is what we offer across our focus areas."
      />
      <section className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((f) => (
          <article key={f.title} className="card">
            <div className="bg-brand mb-5 grid h-12 w-12 place-items-center rounded-2xl font-bold">{f.short}</div>
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm text-mute">{f.detail}</p>
            {f.soon && (
              <span className="mt-4 inline-block rounded-full border border-org px-3 py-1 text-xs text-org">Coming soon</span>
            )}
          </article>
        ))}
      </section>
      <section className="container-x py-16 text-center">
        <h2 className="text-3xl font-bold">Need something built?</h2>
        <p className="mt-3 text-mute">Tell us about your project and we will suggest the best approach.</p>
        <Link href="/contact?type=quote" className="btn btn-primary mt-8">Request a quote</Link>
      </section>
    </>
  );
}
