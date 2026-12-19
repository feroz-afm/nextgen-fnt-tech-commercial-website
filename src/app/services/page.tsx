import { ArrowRight, Check, Handshake } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import T, { N } from "@/i18n/T";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { TechIcon, techColor } from "@/components/tech-icon";
import { Badge } from "@/components/ui/badge";
import { Block } from "@/components/ui/section";
import { serviceCategories } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services from NextGen FNT Tech: web development, software development, AI & machine learning, robotics & automation, and 3D printing & prototyping (coming soon).",
};

const steps = [
  { title: "Discover", text: "We listen to your idea and understand what you need." },
  { title: "Design", text: "We plan the solution and design how it will look and work." },
  { title: "Develop", text: "We build it, test it and improve it step by step." },
  { title: "Deliver", text: "We launch it and help you get started." },
];

/** Services: five categories, each with the services we offer and a button to ask about it. */
export default function ServicesPage() {
  return (
    <PageShell
      crumb="Services"
      tint="orange"
      icon={<Handshake size={34} strokeWidth={1.6} />}
      eyebrow="Services"
      title="What we can do for you."
      intro="Five categories of services, from websites and software to AI, robotics and 3D printing. Pick what you need and tell us about your project."
      extra={
        <nav aria-label="Service categories" className="flex flex-wrap gap-2">
          {serviceCategories.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} className={`foot-chip c${i % 4} focus-ring`}>
              <T>{c.title}</T>
            </a>
          ))}
        </nav>
      }
    >
      <section className="page-x grid gap-8 pb-8">
        {serviceCategories.map((c, i) => (
          <Reveal key={c.id}>
            <article
              id={c.id}
              data-tilt="0"
              className={`panel grid scroll-mt-28 gap-8 p-6 sm:p-9 lg:grid-cols-[19rem_1fr] ${c.comingSoon ? "border-dashed" : ""}`}
            >
              <div>
                <div className="flex items-center gap-4">
                  <TechIcon id={c.tech} />
                  <span className="font-mono text-sm text-muted">
                    <N>{`0${i + 1}`}</N> / <N>{`0${serviceCategories.length}`}</N>
                  </span>
                </div>
                <h2 className="mt-5 text-2xl leading-snug font-semibold sm:text-3xl">
                  <T>{c.title}</T>
                </h2>
                {c.comingSoon ? (
                  <div className="mt-2">
                    <Badge tone="warn">Coming soon</Badge>
                  </div>
                ) : null}
                <p className="mt-3 leading-7 text-muted">
                  <T>{c.summary}</T>
                </p>
                <p className="mt-5 rounded-xl bg-raised px-4 py-3 text-sm leading-6">
                  <span className="font-semibold">
                    <T>Good for:</T>
                  </span>{" "}
                  <T>{c.goodFor}</T>
                </p>
                <Link
                  href={`/contact?topic=${encodeURIComponent(c.title)}`}
                  className={`btn focus-ring mt-6 ${c.comingSoon ? "" : "btn-primary"}`}
                >
                  {c.comingSoon ? <T>Ask to be notified</T> : <T>Ask about this service</T>} <ArrowRight size={16} aria-hidden />
                </Link>
              </div>

              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {c.services.map((s) => (
                  <li key={s.name} className={`flex gap-3 rounded-2xl border border-line bg-bg p-4 ${techColor[c.tech]}`}>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,rgb(var(--c1)),rgb(var(--c2)))] text-white">
                      <Check size={14} strokeWidth={3} aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold">
                        <T>{s.name}</T>
                      </span>
                      <span className="mt-0.5 block text-sm leading-6 text-muted">
                        <T>{s.text}</T>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </section>

      <Block title="How we work" intro="From your idea to a working product, in four steps." muted>
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="h-full">
              <li className="panel h-full p-6">
                <span className="num-chip">
                  <N>{`0${i + 1}`}</N>
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  <T>{s.title}</T>
                </h3>
                <p className="mt-2 leading-7 text-muted">
                  <T>{s.text}</T>
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Block>
    </PageShell>
  );
}
