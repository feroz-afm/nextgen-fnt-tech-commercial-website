"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ShowcaseEngine } from "./showcase-engine";

// What each part of the NX-1 does, shown as the robot opens up on scroll.
const components = [
  { label: "Chassis frame", text: "Rigid aluminium-style base that every module bolts onto." },
  { label: "Drive motors", text: "Four geared DC motors, one per wheel, for four-wheel drive." },
  { label: "Wheels", text: "Rubber tyres with grip for floors, mats and outdoor paths." },
  { label: "Battery pack", text: "Rechargeable pack, mounted low for a stable centre of gravity." },
  { label: "Controller board", text: "The brain: reads sensors, runs your code and drives the motors." },
  { label: "Body shell", text: "Protective shell in your choice of colour." },
  { label: "Lights & sensor bar", text: "Headlights and a front sensor bar for obstacle detection." },
  { label: "AI camera", text: "Optional camera pod for object detection and line tracking." },
  { label: "LiDAR scanner", text: "Spinning laser scanner that maps the room in 360°." },
];

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

/**
 * Tall section with a sticky 3D robot. Scrolling through it spreads the robot
 * into its parts, then walks through what each part does.
 */
export function ExplodedView() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ShowcaseEngine | null>(null);
  const [active, setActive] = useState(-1);
  const [opened, setOpened] = useState(0);

  useEffect(() => {
    let cancelled = false;
    import("./showcase-engine").then(({ ShowcaseEngine }) => {
      if (cancelled || !stageRef.current) return;
      try {
        const engine = new ShowcaseEngine(stageRef.current, undefined, { offset: false, interactive: false });
        engine.showExploded("rover", "#c33bd0", ["camera"]);
        engineRef.current = engine;
        onScroll();
      } catch {
        /* no WebGL: the text still works */
      }
    });

    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
        const open = clamp((p - 0.04) / 0.3);
        engineRef.current?.setExplode(open);
        setOpened(open);
        setActive(p < 0.36 ? -1 : Math.min(components.length - 1, Math.floor(((p - 0.36) / 0.6) * components.length)));
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[340vh] bg-[#0a0b1f]" aria-label="Inside the NX-1 Rover">
      <div className="sticky top-[72px] grid h-[calc(100vh-72px)] overflow-hidden lg:grid-cols-[calc(max(1.5rem,(100vw_-_72rem)/2)_+_25rem)_1fr]">
        <div className="relative z-10 order-2 flex flex-col justify-end p-6 lg:order-1 lg:justify-center lg:pl-[max(1.5rem,calc((100vw_-_72rem)/2))] lg:pr-8">
          <span className="kicker">Inside the NX-1</span>
          <h2 className="mt-3 max-w-[23rem] text-3xl font-extrabold leading-tight break-words sm:text-4xl xl:text-5xl">
            Every part, <span className="text-gradient">engineered.</span>
          </h2>
          <p className="mt-3 hidden text-mute sm:block [@media(max-height:780px)]:hidden">Scroll to open the robot and see what each component does.</p>

          <ol className="mt-5 hidden gap-0.5 lg:grid">
            {components.map((c, i) => (
              <li
                key={c.label}
                className={`rounded-xl border px-4 py-1.5 transition-all duration-300 ${
                  i === active ? "border-pink/50 bg-pink/10" : "border-transparent opacity-50"
                }`}
              >
                <p className="text-sm font-semibold">{c.label}</p>
                <p className={`overflow-hidden text-xs text-mute transition-all duration-300 ${i === active ? "mt-1 max-h-12" : "max-h-0"}`}>{c.text}</p>
              </li>
            ))}
          </ol>

          {/* Phones: show only the current part. */}
          <div className="mt-4 min-h-[76px] rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur lg:hidden" aria-live="polite">
            {active >= 0 ? (
              <>
                <p className="text-sm font-semibold">{components[active].label}</p>
                <p className="mt-1 text-xs text-mute">{components[active].text}</p>
              </>
            ) : (
              <p className="text-sm text-mute">Keep scrolling to open it up.</p>
            )}
          </div>

          <div className="mt-6 flex gap-3">
            <Link href="/configure?model=nx-1" className="btn btn-primary px-5 py-2.5 text-sm">Build yours</Link>
            <Link href="/compare" className="btn btn-ghost px-5 py-2.5 text-sm">Compare robots</Link>
          </div>
        </div>

        <div className="absolute inset-0 lg:relative lg:order-2">
          <div ref={stageRef} className="absolute inset-0" />
          <div className="pointer-events-none absolute top-6 right-6 w-40">
            <div className="flex justify-between text-[11px] text-mute">
              <span>Assembled</span>
              <span>Exploded</span>
            </div>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="bg-brand h-full" style={{ width: `${Math.round(opened * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
