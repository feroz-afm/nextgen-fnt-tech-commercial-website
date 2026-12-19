import { ChevronsRight, CodeXml, PenTool, Rocket, Search } from "lucide-react";
import T, { N } from "@/i18n/T";
import { Reveal } from "@/components/reveal";

const steps = [
  { icon: Search, title: "Discover", text: "We listen to your idea and understand what you need.", color: "c0" },
  { icon: PenTool, title: "Design", text: "We plan the solution and design how it will look and work.", color: "c1" },
  { icon: CodeXml, title: "Develop", text: "We build it, test it and improve it step by step.", color: "c2" },
  { icon: Rocket, title: "Deliver", text: "We launch it and help you get started.", color: "c3" },
];

/** Phitron-style statement with a hand-drawn highlight, then how we work with clients in four steps. */
export function HomeJourney() {
  return (
    <section aria-labelledby="journey-title" className="border-t border-line bg-surface/50 py-24 sm:py-32">
      <div className="page-x">
        <Reveal>
          <h2 id="journey-title" className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
            <span>
              <T>From your idea</T>
            </span>
            <ChevronsRight aria-hidden className="h-10 w-10 text-teal sm:h-14 sm:w-14" strokeWidth={2.4} />
            <span className="scribble">
              <T>to a working product</T>
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-muted">
            <T>Every project at NextGen FNT Tech follows the same four steps.</T>
          </p>
        </Reveal>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="absolute top-10 right-[12%] left-[12%] hidden h-1 rounded-full bg-[linear-gradient(90deg,rgb(var(--accent)),rgb(var(--accent2)),rgb(var(--teal)),rgb(124_58_237))] opacity-30 lg:block"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <Reveal delay={i * 110}>
                <span
                  className={`relative mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-bg text-white shadow-soft ${s.color} bg-[linear-gradient(135deg,rgb(var(--c1)),rgb(var(--c2)))]`}
                >
                  <s.icon size={30} strokeWidth={1.8} aria-hidden />
                  <span className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full border border-line bg-surface font-mono text-xs font-semibold text-fg">
                    <N>{i + 1}</N>
                  </span>
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  <T>{s.title}</T>
                </h3>
                <p className="mx-auto mt-2 max-w-[16rem] leading-7 text-muted">
                  <T>{s.text}</T>
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
