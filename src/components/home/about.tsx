import T, { N } from "@/i18n/T";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/ui/section";
import { SphereCard } from "./sphere-card";

const points = [
  {
    title: "We explore emerging technology",
    text: "Artificial intelligence, computer vision, robotics, software and the web: we study what is new and what it can do.",
  },
  {
    title: "We turn ideas into working prototypes",
    text: "An idea becomes real when it is built and tested. We prototype quickly, learn from the results and improve.",
  },
  {
    title: "We build practical solutions",
    text: "Research, creativity and engineering come together in solutions that are simple, useful and made to last.",
  },
];

/** Facts about the company today (not performance figures). */
const facts = [
  { value: "3", label: "Founders", color: "text-[#facc15]" },
  { value: "6", label: "Technology areas", color: "text-[#34d399]" },
  { value: "5", label: "Research interests", color: "text-[#38bdf8]" },
  { value: "1", label: "Parent company: Fikron Group", color: "text-[#ff8a3d]" },
];

export function HomeAbout() {
  return (
    <Section
      copy={{
        id: "about",
        eyebrow: "Who we are",
        title: "Ideas become innovation here.",
        intro:
          "NextGen FNT Tech is focused on exploring emerging technologies, developing innovative ideas, and building practical solutions through research, creativity, and engineering.",
      }}
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
        <ol className="grid gap-5">
          {points.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 80} className="panel flex h-full gap-5 p-6">
                <span className="num-chip shrink-0">
                  <N>{i + 1}</N>
                </span>
                <div>
                  <h3 className="text-lg leading-snug font-semibold">
                    <T>{p.title}</T>
                  </h3>
                  <p className="mt-1.5 leading-7 text-muted">
                    <T>{p.text}</T>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal delay={120} className="min-h-[24rem]">
          <SphereCard className="h-full min-h-[24rem]" />
        </Reveal>
      </div>

      <Reveal className="mt-8">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-night px-6 py-9 text-white shadow-[0_30px_60px_-30px_rgb(8_27_58/0.7)] sm:px-10">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_16rem_at_50%_0%,rgb(79_125_255/0.25),transparent_70%)]" />
          <ul className="relative grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4">
            {facts.map((f) => (
              <li key={f.label}>
                <p className={`font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight sm:text-6xl ${f.color}`}>
                  <N>{f.value}</N>
                </p>
                <p className="mt-2 px-2 text-sm text-white/80">
                  <T>{f.label}</T>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <p className="mt-4 text-sm leading-7 text-muted">
        <T>These are simple facts about the company today, not results or statistics.</T>
      </p>
    </Section>
  );
}
