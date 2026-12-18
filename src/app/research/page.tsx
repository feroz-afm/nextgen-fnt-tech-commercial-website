import type { Metadata } from "next";
import Link from "next/link";
import { ArtLayer } from "@/components/card-slider/project-art";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { researchAreas } from "@/lib/research";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Research interests of NextGen FNT Tech: AI research, computer vision applications, intelligent automation, engineering experiments and innovative technology solutions.",
};

/** Research & Innovation: areas of interest with animated technical visuals. */
export default function ResearchPage() {
  return (
    <>
      <PageHero
        kicker="Research & innovation"
        title={<>Questions that <span className="text-gradient">drive us.</span></>}
        lead="These are the areas we are interested in exploring. As our research develops, we will share progress and results in News & Updates."
      />

      {/* Signal line connecting the areas */}
      <section className="container-x relative pb-16">
        <div className="pointer-events-none absolute top-0 bottom-16 left-[2.15rem] hidden w-px bg-gradient-to-b from-pink/60 via-mag/40 to-transparent md:block" />
        <div className="grid gap-8">
          {researchAreas.map((r, i) => (
            <Reveal key={r.id}>
              <article id={r.id} className="relative grid scroll-mt-28 gap-6 md:grid-cols-[4.3rem_1fr]">
                <div className="hidden md:block">
                  <span className="sticky top-28 grid h-[4.3rem] w-[4.3rem] place-items-center rounded-2xl border border-pink/30 bg-[#101827] font-mono text-lg text-pink shadow-[0_0_30px_rgb(0_200_255/0.25)]">
                    0{i + 1}
                  </span>
                </div>
                <div className="grid overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 backdrop-blur-md lg:grid-cols-[1.3fr_1fr]">
                  <div className="p-8 sm:p-10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-pink md:hidden">0{i + 1}</span>
                    <h2 className="text-2xl font-bold sm:text-3xl">{r.title}</h2>
                    <p className="mt-3 text-lg leading-relaxed text-mute">{r.summary}</p>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">Questions we want to explore</p>
                    <ul className="mt-3 grid gap-2">
                      {r.questions.map((q) => (
                        <li key={q} className="flex gap-3 text-sm">
                          <span className="text-pink">?</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative min-h-56">
                    <ArtLayer category={r.art} title={r.title} />
                    {/* Scanning line for a live, technical feel */}
                    <div className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-pink/15 to-transparent animate-[scan_4s_linear_infinite]" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <h2 className="text-3xl font-bold">Want to collaborate on research?</h2>
        <p className="mx-auto mt-3 max-w-xl text-mute">Students, researchers and organisations are welcome to get in touch.</p>
        <Link href="/contact" className="btn btn-primary mt-6">Contact us</Link>
      </section>
    </>
  );
}
