import type { Metadata } from "next";
import Link from "next/link";
import { ArtLayer } from "@/components/card-slider/project-art";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { TechCard } from "@/components/tech-card";
import { TechIcon } from "@/components/tech-icon";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "AI & machine learning, computer vision, robotics & automation, software and web development, and 3D printing & prototyping (coming soon) at NextGen FNT Tech.",
};

/** Technologies: six interactive cards, then a detail section for each area. */
export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        kicker="Technologies"
        title={<>The technologies <span className="text-gradient">we explore.</span></>}
        lead="Six focus areas where we research, experiment and build. Select one to learn more."
      />

      <section className="container-x grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((t, i) => (
          <Reveal key={t.id} delay={(i % 3) * 90} className="h-full">
            <TechCard tech={t} index={i} href={`#${t.id}`} />
          </Reveal>
        ))}
      </section>

      {/* Detail for each technology ("Learn More" target) */}
      <section className="container-x grid gap-8 py-8">
        {technologies.map((t, i) => (
          <Reveal key={t.id}>
            <article
              id={t.id}
              className="grid scroll-mt-28 overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 backdrop-blur-md md:grid-cols-[1fr_1.2fr]"
            >
              <div className={`relative min-h-64 ${i % 2 ? "md:order-2" : ""}`}>
                <ArtLayer category={t.short} title={t.title} />
                <span className="absolute top-5 left-5 font-mono text-xs text-white/70">0{i + 1} / 06</span>
              </div>
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-4">
                  <TechIcon id={t.id} size={48} />
                  {t.comingSoon && (
                    <span className="rounded-full border border-org/50 bg-org/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-org">
                      Coming Soon
                    </span>
                  )}
                </div>
                <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{t.title}</h2>
                <p className="mt-3 leading-relaxed text-mute">{t.description}</p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-pink">
                  {t.comingSoon ? "What we plan to explore" : "What we explore"}
                </p>
                <ul className="mt-3 grid gap-2">
                  {t.explores.map((e) => (
                    <li key={e} className="flex items-center gap-3 text-sm">
                      <span className="bg-brand h-1.5 w-1.5 rounded-full" />
                      {e}
                    </li>
                  ))}
                </ul>
                {t.comingSoon && (
                  <p className="mt-6 rounded-xl border border-org/30 bg-org/5 px-4 py-3 text-sm text-mute">
                    3D printing and prototyping is not available yet. Follow our news for updates.
                  </p>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-16 text-center">
        <h2 className="text-3xl font-bold">Interested in one of these areas?</h2>
        <Link href="/contact" className="btn btn-primary mt-6">Let&apos;s talk</Link>
      </section>
    </>
  );
}
