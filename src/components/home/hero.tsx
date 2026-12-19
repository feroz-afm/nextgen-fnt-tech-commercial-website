import { ArrowRight, Bot, BrainCircuit, Cpu, Globe, ScanEye, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import T from "@/i18n/T";
import { founders } from "@/lib/founders";
import { marqueeItems, site } from "@/lib/site";
import { Marquee } from "@/components/ui/marquee";

const lines = [
  { text: "Engineering" },
  { text: "Tomorrow.", highlight: true },
  { text: "Innovating Today." },
];

const highlights = [
  { icon: BrainCircuit, label: "AI & ML", value: "Learning from data", pos: "left-[-3%] top-[3%]", color: "c0" },
  { icon: Bot, label: "Robotics", value: "Machines that move", pos: "right-[-4%] top-[13%]", color: "c2" },
  { icon: Globe, label: "Web & Software", value: "Tools people use", pos: "left-[-7%] bottom-[16%]", color: "c1" },
];

/** Portrait positions inside the arch (percent of the visual). */
const spots = ["left-[4%] top-[22%] w-[40%]", "right-[3%] top-[36%] w-[40%]", "left-[30%] bottom-[-4%] w-[36%]"];

/** Small floating tech tiles around the visual, like the icons on Phitron. */
const tiles = [
  { icon: Cpu, pos: "-left-4 top-[48%]", color: "c3", delay: "-1s" },
  { icon: ScanEye, pos: "right-[10%] -top-3", color: "c1", delay: "-3s" },
  { icon: Sparkles, pos: "-right-2 bottom-[22%]", color: "c0", delay: "-4.5s" },
];

export function HomeHero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div aria-hidden className="grid-paper pointer-events-none absolute inset-0 -z-10" />
      {/* outlined backdrop words, purely decorative */}
      <p
        aria-hidden
        className="ghost-text ghost-move pointer-events-none absolute inset-x-0 top-28 hidden text-center font-[family-name:var(--font-display)] text-[6.4vw] leading-none font-bold tracking-tight uppercase select-none sm:block"
      >
        NextGen FNT Tech
      </p>

      <div className="page-x relative grid grid-cols-1 items-center gap-16 pt-36 pb-24 sm:pt-44 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p
            style={{ animationDelay: "0.05s" }}
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2 font-mono text-[0.78rem] text-muted uppercase tracking-telemetry"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" aria-hidden />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            </span>
            <T>{site.parent}</T>
          </p>

          <p style={{ animationDelay: "0.12s" }} className="rise caret mt-7 font-mono text-lg text-accent2 sm:text-xl">
            <T>{site.tagline}</T>
          </p>

          <h1 className="mt-3 text-[2.7rem] leading-[1.06] font-semibold tracking-[-0.03em] sm:text-6xl xl:text-[4.1rem]">
            <span className="sr-only">
              <T>{site.headline}</T>
            </span>
            <span aria-hidden>
              {lines.map((l, i) => (
                <span key={l.text} style={{ animationDelay: `${0.18 + i * 0.1}s` }} className={`rise block ${l.highlight ? "text-gradient" : ""}`}>
                  <T>{l.text}</T>
                </span>
              ))}
            </span>
          </h1>

          <p style={{ animationDelay: "0.55s" }} className="rise mt-8 max-w-xl text-lg leading-8 text-muted">
            <T>Exploring technology, developing innovative ideas, and building practical solutions for a smarter future.</T>
          </p>
          <p style={{ animationDelay: "0.65s" }} className="rise mt-4 max-w-xl text-sm leading-7 text-muted/85">
            <T>We are a young company of three founders. Our first projects are on the way, and we share them here as they take shape.</T>
          </p>

          <div style={{ animationDelay: "0.75s" }} className="rise mt-10 flex flex-wrap gap-3 sm:gap-4">
            <Link href="/technologies" className="btn btn-primary focus-ring">
              <T>Explore Our Technologies</T> <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/projects" className="btn focus-ring">
              <T>Discover Our Projects</T>
            </Link>
            <Link href="/contact" className="btn focus-ring">
              <T>Contact Us</T>
            </Link>
          </div>
        </div>

        <div style={{ animationDelay: "0.3s" }} className="rise">
          {/* The whole visual tilts toward the pointer; layers sit at different depths. */}
          <div data-tilt="9" className="relative mx-auto aspect-[1/1.08] w-full max-w-[31rem]">
            <div
              aria-hidden
              className="absolute inset-x-[8%] top-[8%] bottom-0 rounded-t-[999px] border border-line bg-gradient-to-b from-soft via-surface to-surface shadow-soft"
            />
            <div aria-hidden className="spin-slow absolute top-[14%] left-[14%] aspect-square w-[72%] rounded-full border border-dashed border-accent/40" />
            <div aria-hidden className="spin-slow absolute top-[34%] right-[4%] aspect-square w-[42%] rounded-full border border-dashed border-accent2/40 [animation-direction:reverse]" />

            {founders.map((f, i) => (
              <div key={f.name} className={`absolute ${spots[i]} [transform-style:preserve-3d]`} style={{ transform: `translateZ(${60 + i * 12}px)` }}>
                <div className="animate-pop" style={{ animationDelay: `${0.6 + i * 0.15}s` }}>
                  <div className="animate-float" style={{ animationDelay: `${i * -2.2}s` }}>
                    <div className="aspect-square w-full rounded-full bg-gradient-to-br from-accent to-accent2 p-[3.5%] shadow-glow">
                      <Image
                        src={f.photo}
                        alt={`${f.name}, ${f.role}`}
                        width={320}
                        height={320}
                        priority={i === 0}
                        className="h-full w-full rounded-full object-cover object-top"
                      />
                    </div>
                    <p className="relative z-10 mx-auto mt-2.5 w-fit rounded-full border border-line bg-surface px-2.5 py-1 text-center text-[0.68rem] font-semibold whitespace-nowrap shadow-soft sm:px-3 sm:text-xs">
                      {f.name}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {highlights.map((h, i) => (
              <div key={h.label} className={`absolute ${h.pos} hidden [transform-style:preserve-3d] sm:block`} style={{ transform: "translateZ(110px)" }}>
                <div className="animate-float" style={{ animationDelay: `${-i * 1.7 - 1}s` }}>
                  <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-soft">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${h.color} bg-[linear-gradient(135deg,rgb(var(--c1)),rgb(var(--c2)))]`}>
                      <h.icon size={18} aria-hidden />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-sm font-semibold">
                        <T>{h.label}</T>
                      </span>
                      <span className="block text-xs text-muted">
                        <T>{h.value}</T>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {tiles.map((t) => (
              <span key={t.pos} aria-hidden className={`absolute ${t.pos} hidden sm:block`} style={{ transform: "translateZ(140px)" }}>
                <span
                  className={`animate-float grid h-11 w-11 place-items-center rounded-2xl text-white shadow-soft ${t.color} bg-[linear-gradient(135deg,rgb(var(--c1)),rgb(var(--c2)))]`}
                  style={{ animationDelay: t.delay }}
                >
                  <t.icon size={20} />
                </span>
              </span>
            ))}
          </div>
          <p className="mt-10 text-center font-mono text-sm font-medium text-fg/70 uppercase tracking-telemetry">
            <T>The founders</T> · <T>Computer Science & Engineering</T>
          </p>
        </div>
      </div>

      <Marquee items={marqueeItems} />
    </div>
  );
}
