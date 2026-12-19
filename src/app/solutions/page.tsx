import type { Metadata } from "next";
import Link from "next/link";
import { ArtLayer } from "@/components/project-art";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Robotics and AI solutions for education, industry, agriculture and research.",
};

const steps = [
  { n: "01", title: "Consult", text: "We visit or call, understand your goals and budget." },
  { n: "02", title: "Design", text: "We propose robots, sensors and software that fit." },
  { n: "03", title: "Install", text: "We set everything up on site and test it with you." },
  { n: "04", title: "Train & support", text: "Your team learns to use it, and we stay on call." },
];

/** Solutions by industry (`lib/content.ts`), each with demo and quote links that prefill the contact form. */
export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker="Solutions"
        title={<>Robotics that <span className="text-gradient">does real work</span></>}
        lead="From school labs to factory floors: we design, build and support robotics and AI for your field."
      />

      <section className="container-x grid gap-8 pb-16">
        {solutions.map((s, i) => (
          <Reveal key={s.slug}>
            <article id={s.slug} className="grid scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-[#101827]/70 backdrop-blur-md md:grid-cols-2">
              <div className={`relative min-h-[260px] ${i % 2 ? "md:order-2" : ""}`}>
                <ArtLayer tone="dark" category={s.category} title={s.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-5 left-6 text-5xl font-extrabold text-white/90">0{i + 1}</span>
              </div>
              <div className="p-8 sm:p-10">
                <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
                <p className="mt-3 text-mute">{s.summary}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-pink">Why it helps</p>
                    <ul className="mt-2 grid gap-1.5 text-sm text-mute">
                      {s.points.map((p) => <li key={p}>• {p}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-org">What we provide</p>
                    <ul className="mt-2 grid gap-1.5 text-sm text-mute">
                      {s.offer.map((p) => <li key={p}>• {p}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/contact?type=demo&topic=${encodeURIComponent(s.title)}`} className="btn btn-primary px-5 py-2.5 text-sm">Request a demo</Link>
                  <Link href={`/contact?type=quote&topic=${encodeURIComponent(s.title)}`} className="btn btn-ghost px-5 py-2.5 text-sm">Get a quote</Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-16">
        <div className="text-center">
          <span className="kicker">How we work</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">From first call to working system</h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <li className="card h-full">
                <span className="text-gradient text-3xl font-extrabold">{s.n}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-mute">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
