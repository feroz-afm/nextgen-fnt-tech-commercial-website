import { Cpu } from "lucide-react";
import type { Metadata } from "next";
import T, { N } from "@/i18n/T";
import { ArtLayer } from "@/components/project-art";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { TechCard } from "@/components/tech-card";
import { TechIcon } from "@/components/tech-icon";
import { Badge } from "@/components/ui/badge";
import { Block } from "@/components/ui/section";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "AI & machine learning, computer vision, robotics & automation, software and web development, and 3D printing & prototyping (coming soon) at NextGen FNT Tech.",
};

/** Technologies: six interactive cards, then a detail section for each area ("Learn More" target). */
export default function TechnologiesPage() {
  return (
    <PageShell
      crumb="Technologies"
      tint="blue"
      icon={<Cpu size={34} strokeWidth={1.6} />}
      eyebrow="Technologies"
      title="The technologies we explore."
      intro="Six focus areas where we research, experiment and build. Select one to learn more."
    >
      <section className="page-x grid gap-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((t, i) => (
          <Reveal key={t.id} delay={(i % 3) * 80} className="h-full">
            <TechCard tech={t} index={i} href={`#${t.id}`} />
          </Reveal>
        ))}
      </section>

      <Block title="In detail" intro="What each area means for us, and what we want to explore in it." muted>
        <div className="grid gap-8">
          {technologies.map((t, i) => (
            <Reveal key={t.id}>
              <article id={t.id} data-tilt="0" className="panel grid scroll-mt-28 overflow-hidden md:grid-cols-[1fr_1.25fr]">
                <div className={`relative min-h-60 ${i % 2 ? "md:order-2" : ""}`}>
                  <ArtLayer category={t.short} title={t.title} />
                  <span className="absolute top-4 left-4 rounded-full bg-surface/90 px-3 py-1 font-mono text-xs text-muted shadow-soft">
                    <N>{`0${i + 1}`}</N> / <N>06</N>
                  </span>
                </div>
                <div className="p-7 sm:p-10">
                  <div className="flex items-center gap-4">
                    <TechIcon id={t.id} />
                    {t.comingSoon ? <Badge tone="warn">Coming soon</Badge> : null}
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold sm:text-3xl">
                    <T>{t.title}</T>
                  </h2>
                  <p className="mt-3 leading-7 text-muted">
                    <T>{t.description}</T>
                  </p>
                  <p className="eyebrow mt-6">
                    <T>{t.comingSoon ? "What we plan to explore" : "What we explore"}</T>
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {t.explores.map((e) => (
                      <li key={e} className="flex items-center gap-3">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent2" />
                        <T>{e}</T>
                      </li>
                    ))}
                  </ul>
                  {t.comingSoon ? (
                    <p className="mt-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                      <T>3D printing and prototyping is not available yet. Follow our news for updates.</T>
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Block>
    </PageShell>
  );
}
