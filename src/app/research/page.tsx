import { Microscope } from "lucide-react";
import type { Metadata } from "next";
import T, { N } from "@/i18n/T";
import { ArtLayer } from "@/components/project-art";
import { PageShell } from "@/components/page-shell";
import { ResearchIcon } from "@/components/research-icon";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { researchAreas } from "@/lib/research";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Research interests of NextGen FNT Tech: AI research, computer vision applications, intelligent automation, engineering experiments and innovative technology solutions.",
};

/** Research & Innovation: five areas of interest with technical illustrations and the questions behind them. */
export default function ResearchPage() {
  return (
    <PageShell
      crumb="Research"
      tint="violet"
      icon={<Microscope size={34} strokeWidth={1.6} />}
      eyebrow="Research & innovation"
      title="Questions that drive us."
      intro="These are the areas we are interested in exploring. As our research develops, we will share progress and results in News & Updates."
      extra={<Badge tone="blue">Status: exploring</Badge>}
    >
      <section className="page-x relative pb-20">
        <div aria-hidden className="absolute top-0 bottom-20 left-[2.95rem] hidden w-px bg-gradient-to-b from-accent via-accent2 to-transparent opacity-40 md:block" />
        <div className="grid gap-8">
          {researchAreas.map((r, i) => (
            <Reveal key={r.id}>
              <article id={r.id} className="relative grid scroll-mt-28 gap-6 md:grid-cols-[6rem_1fr]">
                <div className="hidden md:block">
                  <span className="sticky top-32 mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface font-mono text-lg font-semibold text-accent-text shadow-soft">
                    <N>{`0${i + 1}`}</N>
                  </span>
                </div>
                <div data-tilt="0" className="panel grid overflow-hidden lg:grid-cols-[1.35fr_1fr]">
                  <div className="p-7 sm:p-10">
                    <div className="flex items-center gap-4">
                      <ResearchIcon id={r.id} />
                      <Badge tone="blue">Exploring</Badge>
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold sm:text-3xl">
                      <T>{r.title}</T>
                    </h2>
                    <p className="mt-3 text-lg leading-8 text-muted">
                      <T>{r.summary}</T>
                    </p>
                    <p className="eyebrow mt-6">
                      <T>Questions we want to explore</T>
                    </p>
                    <ul className="mt-3 grid gap-2.5">
                      {r.questions.map((q) => (
                        <li key={q} className="flex gap-3 leading-7">
                          <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-soft text-xs font-bold text-accent-text">?</span>
                          <T>{q}</T>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative min-h-56 border-t border-line lg:border-t-0 lg:border-l">
                    <ArtLayer category={r.art} title={r.title} />
                    <div className="pointer-events-none absolute inset-x-0 h-16 animate-[scan_4s_linear_infinite] bg-gradient-to-b from-transparent via-accent2/15 to-transparent" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
