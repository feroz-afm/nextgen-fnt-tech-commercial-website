import { ArrowRight } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import { Reveal } from "@/components/reveal";
import { ResearchIcon } from "@/components/research-icon";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { researchAreas } from "@/lib/research";

/** Research interests, each with an "Exploring" status (ASD research-area cards). */
export function HomeResearch() {
  return (
    <Section
      className="block-muted"
      copy={{
        id: "research",
        eyebrow: "Research & innovation",
        title: "Curious by design.",
        intro: "The questions we want to explore, from intelligent systems to hands-on engineering. These are interests, not finished results.",
      }}
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {researchAreas.map((r, i) => (
          <Reveal key={r.id} delay={(i % 3) * 80} className={i === 0 ? "h-full lg:row-span-2" : "h-full"}>
            <Link href={`/research#${r.id}`} className="panel group flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <ResearchIcon id={r.id} />
                <Badge tone="blue">Exploring</Badge>
              </div>
              <h3 className="mt-6 text-xl leading-snug font-semibold">
                <T>{r.title}</T>
              </h3>
              <p className="mt-3 flex-1 leading-7 text-muted">
                <T>{r.summary}</T>
              </p>
              {i === 0 ? (
                <ul className="mt-5 grid gap-2 border-t border-line pt-5 text-sm">
                  {r.questions.map((q) => (
                    <li key={q} className="flex gap-2.5">
                      <span className="font-semibold text-accent">?</span>
                      <T>{q}</T>
                    </li>
                  ))}
                </ul>
              ) : null}
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-text">
                <T>Read more</T> <ArrowRight size={15} aria-hidden className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
