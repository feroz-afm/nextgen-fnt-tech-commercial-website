"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Progress, ShowcaseEngine } from "./showcase-engine";
import { showcaseModels } from "./showcase-data";

/**
 * Full-width 3D stage: a robot assembles piece by piece on a glowing ring.
 * Arrows switch robots, swatches change the body colour, drag to rotate.
 */
export function RobotShowcase({ heading = true }: { heading?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ShowcaseEngine | null>(null);
  const [index, setIndex] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [progress, setProgress] = useState<Progress>({ label: "Loading", step: 0, total: 1, done: false });
  const [failed, setFailed] = useState(false);

  const model = showcaseModels[index];

  // Create the 3D engine once, loading three.js only in the browser.
  useEffect(() => {
    let cancelled = false;
    import("./showcase-engine")
      .then(({ ShowcaseEngine }) => {
        if (cancelled || !stageRef.current) return;
        try {
          const engine = new ShowcaseEngine(stageRef.current, setProgress);
          engineRef.current = engine;
          const first = showcaseModels[0];
          engine.show(first.kind, first.colors[0].hex);
        } catch {
          setFailed(true);
        }
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  const pick = (i: number) => {
    if (i === index) return;
    const m = showcaseModels[i];
    engineRef.current?.show(m.kind, m.colors[0].hex);
    setIndex(i);
    setColorIdx(0);
  };

  const go = (dir: 1 | -1) => pick((index + dir + showcaseModels.length) % showcaseModels.length);

  const pct = progress.done ? 100 : Math.round((progress.step / progress.total) * 100);

  return (
    <section
      className="relative isolate h-[88vh] min-h-[600px] w-full overflow-hidden bg-[#0a0b1f]"
      aria-label="3D robot showcase"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div ref={stageRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      {failed && (
        <div className="absolute inset-0 grid place-items-center text-mute">3D view is not supported in this browser.</div>
      )}

      {/* Text and actions: pointer events only on the controls, so the canvas stays draggable. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="container-x flex h-full flex-col justify-between py-10 sm:py-14">
          <div className="max-w-md">
            {heading && (
              <>
                <span className="kicker">NextGen Robotics</span>
                <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                  Built <span className="text-gradient">piece by piece.</span>
                </h1>
              </>
            )}
            <div key={model.id} className="animate-[fadeUp_.6s_ease_both]">
              <p className="mt-5 text-xl font-semibold">{model.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-mute sm:text-base">{model.tagline}</p>
            </div>
            <div className="pointer-events-auto mt-6 flex flex-wrap gap-3">
              <Link href={`/products/${model.product}`} className="btn btn-primary px-5 py-2.5 text-sm">
                Order {model.name}
              </Link>
              <button type="button" onClick={() => engineRef.current?.rebuild()} className="btn btn-ghost px-5 py-2.5 text-sm">
                Rebuild ↻
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="pointer-events-auto">
              <p className="mb-2 text-xs text-mute">Colour · {model.colors[colorIdx].name}</p>
              <div className="flex gap-2">
                {model.colors.map((c, i) => (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={`Colour ${c.name}`}
                    onClick={() => {
                      setColorIdx(i);
                      engineRef.current?.setColor(c.hex);
                    }}
                    className={`h-7 w-7 rounded-full border-2 transition ${i === colorIdx ? "scale-110 border-white" : "border-white/20"}`}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="w-full max-w-xs sm:w-64" aria-live="polite">
              <div className="flex justify-between text-xs text-mute">
                <span>{progress.done ? "Assembled · drag to rotate" : `Assembling · ${progress.label}`}</span>
                <span>{pct}%</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="bg-brand h-full transition-[width] duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="pointer-events-auto flex gap-2">
              {showcaseModels.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Show ${m.name}`}
                  onClick={() => pick(i)}
                  className={`h-1.5 rounded-full transition-all ${i === index ? "bg-brand w-8" : "w-4 bg-white/25"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Spec tiles, like the badges in the reference video. */}
        <div key={`specs-${model.id}`} className="absolute top-1/2 right-4 hidden -translate-y-1/2 gap-3 sm:right-8 md:grid">
          {model.specs.map((s, i) => (
            <div
              key={s.label}
              className="w-28 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-right backdrop-blur-md animate-[fadeUp_.6s_ease_both]"
              style={{ animationDelay: `${0.15 * i}s` }}
            >
              <strong className="block text-2xl font-extrabold">{s.value}</strong>
              <span className="text-[11px] uppercase tracking-widest text-mute">{s.label}</span>
            </div>
          ))}
          <span className="text-right text-[10px] text-mute/60">Sample 3D model &amp; specs</span>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous robot"
          className="pointer-events-auto absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-lg backdrop-blur hover:border-pink sm:left-6"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next robot"
          className="pointer-events-auto absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-lg backdrop-blur hover:border-pink sm:right-6 md:right-44"
        >
          ›
        </button>
      </div>
    </section>
  );
}
