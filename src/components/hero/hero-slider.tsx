"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ShowcaseEngine } from "@/components/showcase/showcase-engine";
import { heroFocus, heroSlides, type HeroSlide } from "./hero-slides";

const AUTOPLAY_MS = 7000;
const EXPAND_MS = 900;
const VISIBLE_CARDS = 3;

/**
 * Full-screen home hero in the "animated cards opening" style:
 * a big title on the left, upcoming slides as cards on the right.
 * The next card grows into the full background, then the still image
 * fades into the live 3D scene, which visitors can drag to rotate.
 */
export function HeroSlider() {
  const stageRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ShowcaseEngine | null>(null);
  const [order, setOrder] = useState(() => heroSlides.map((_, i) => i));
  const [recycled, setRecycled] = useState<number | null>(null);
  const [live, setLive] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const busy = useRef(false);
  const reduce = useRef(false);

  const active = heroSlides[order[0]];

  /** Puts a slide's scene on the live 3D stage, then reveals it. */
  const goLive = useCallback((slide: HeroSlide) => {
    const engine = engineRef.current;
    if (!engine) return;
    const s = slide.scene;
    engine.setZoom(s.zoom);
    if (s.exploded) {
      engine.showExploded(s.kind, s.color, s.extras ?? []);
      engine.setExplode(1);
    } else {
      engine.show(s.kind, s.color, s.extras ?? [], "none");
    }
    engine.setView(s.azimuth, s.elevation);
    // Wait two frames so the new scene is drawn before the still fades away.
    requestAnimationFrame(() => requestAnimationFrame(() => setLive(slide.id)));
  }, []);

  // Start the 3D engine (three.js loads only in the browser).
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let obs: ResizeObserver | null = null;
    import("@/components/showcase/showcase-engine").then(({ ShowcaseEngine }) => {
      const el = stageRef.current;
      if (cancelled || !el) return;
      try {
        const engine = new ShowcaseEngine(el, undefined, { focus: heroFocus });
        engineRef.current = engine;
        // Phones: robot in the upper half, text below it.
        const fit = () => {
          const tall = el.clientWidth / Math.max(1, el.clientHeight) < 1;
          engine.setFocus(tall ? 0 : heroFocus.x, tall ? 0.2 : heroFocus.y);
        };
        obs = new ResizeObserver(fit);
        obs.observe(el);
        fit();
        goLive(heroSlides[0]);
      } catch {
        /* No WebGL: the still images keep working. */
      }
    });
    return () => {
      cancelled = true;
      obs?.disconnect();
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [goLive]);

  // The exploded slide gently closes and opens while it is on screen.
  useEffect(() => {
    if (!active.scene.exploded || live !== active.id || reduce.current) return;
    let open = true;
    const id = setInterval(() => {
      open = !open;
      engineRef.current?.explodeTo(open ? 1 : 0.15, 1.6);
    }, 3200);
    return () => clearInterval(id);
  }, [active, live]);

  const go = useCallback((dir: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    setLive(null);
    let nextSlide: HeroSlide;
    setOrder((o) => {
      if (dir === 1) {
        setRecycled(o[0]);
        nextSlide = heroSlides[o[1]];
        return [...o.slice(1), o[0]];
      }
      nextSlide = heroSlides[o[o.length - 1]];
      return [o[o.length - 1], ...o.slice(0, -1)];
    });
    setTick((t) => t + 1);
    setTimeout(() => {
      setRecycled(null);
      busy.current = false;
      if (nextSlide) goLive(nextSlide);
    }, EXPAND_MS);
  }, [goLive]);

  const jumpTo = (index: number) => {
    const steps = (order.indexOf(index) + heroSlides.length) % heroSlides.length;
    if (steps === 0 || busy.current) return;
    busy.current = true;
    setLive(null);
    setOrder((o) => [...o.slice(steps), ...o.slice(0, steps)]);
    setTick((t) => t + 1);
    setTimeout(() => {
      busy.current = false;
      goLive(heroSlides[index]);
    }, EXPAND_MS);
  };

  useEffect(() => {
    if (paused || reduce.current) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [paused, tick, go]);

  /** Slot 0 is the full background; slots 1..n are cards at the bottom right. */
  const slotStyle = (slot: number): React.CSSProperties => {
    if (slot === 0) return { left: "0%", top: "0%", width: "100%", height: "100%", borderRadius: 0, zIndex: 2 };
    const k = slot - 1;
    return {
      left: `calc(58% + ${k} * (min(12vw, 176px) + 16px))`,
      top: "61%",
      width: "min(12vw, 176px)",
      height: "min(16.5vw, 240px)",
      borderRadius: 16,
      zIndex: 20 + slot,
      opacity: slot > VISIBLE_CARDS ? 0 : 1,
    };
  };

  return (
    <section
      className="relative isolate h-[calc(100svh-72px)] min-h-[620px] w-full overflow-hidden bg-[#0a0b22]"
      aria-roledescription="carousel"
      aria-label="NextGen robots"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {/* Live 3D stage */}
      <div ref={stageRef} className="absolute inset-0 z-[1] cursor-grab active:cursor-grabbing" onPointerDown={() => setPaused(true)} />

      {/* Slides: the full background still and the cards */}
      {order.map((itemIndex, slot) => {
        const s = heroSlides[itemIndex];
        const isRecycled = itemIndex === recycled;
        const full = slot === 0;
        return (
          <div
            key={s.id}
            aria-hidden={!full}
            className={`pointer-events-none absolute overflow-hidden ${full ? "" : "hidden shadow-[0_24px_60px_rgb(0_0_0/0.6)] ring-1 ring-white/15 md:block"} ${
              isRecycled ? "" : "transition-[left,top,width,height,border-radius,opacity] duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)]"
            }`}
            style={{ ...slotStyle(slot), ...(isRecycled ? { opacity: 0 } : null) }}
          >
            {/* The large still shows while a card opens; it fades out once the 3D scene is live. */}
            <img
              src={`/slides/${s.id}${full ? "" : "-card"}.jpg`}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${full && live === s.id ? "opacity-0" : "opacity-100"} ${full ? "max-md:opacity-0" : ""}`}
            />
            {!full && (
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/10 to-transparent p-3.5">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/70">{s.kicker.split(" · ")[1]}</span>
                <strong className="mt-0.5 text-sm font-extrabold uppercase leading-tight">{s.title.join(" ")}</strong>
              </div>
            )}
          </div>
        );
      })}

      {/* Shading so the title reads well */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#07081a]/90 via-[#07081a]/30 to-transparent max-md:bg-gradient-to-t max-md:from-[#07081a] max-md:via-[#07081a]/50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-gradient-to-t from-[#07081a]/80 to-transparent" />

      {/* Title and actions */}
      <div className="pointer-events-none relative z-30 flex h-full items-end pb-28 md:items-center md:pb-0">
        <div className="container-x">
          <div key={active.id} className="max-w-xl">
            <div className="flex items-center gap-3 animate-[fadeUp_.6s_.15s_ease_both]">
              <span className="bg-brand h-0.5 w-10 rounded-full" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">{active.kicker}</span>
            </div>
            <h1 className="mt-5 font-extrabold uppercase leading-[0.88] tracking-tight">
              {active.title.map((line, i) => (
                <span
                  key={line}
                  className={`block w-fit whitespace-nowrap pr-2 text-[clamp(2.6rem,7.6vw,6.6rem)] animate-[fadeUp_.8s_ease_both] ${i === 1 ? "text-gradient" : ""}`}
                  style={{ animationDelay: `${0.25 + i * 0.12}s` }}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-base text-white/80 animate-[fadeUp_.8s_.5s_ease_both] sm:text-lg">{active.text}</p>
            <div className="pointer-events-auto mt-8 flex flex-wrap gap-3 animate-[fadeUp_.8s_.6s_ease_both]">
              <Link href={active.href} className="btn btn-primary">{active.cta}</Link>
              <Link href="/products" className="btn btn-ghost backdrop-blur">Shop all</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Controls: arrows, progress, slide number */}
      <div className="absolute inset-x-0 bottom-7 z-30">
        <div className="container-x flex items-center gap-4 md:pl-[calc(58%-1.5rem)]">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/25 text-xl backdrop-blur transition hover:border-pink">‹</button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/25 text-xl backdrop-blur transition hover:border-pink">›</button>
          <div className="h-0.5 flex-1 overflow-hidden rounded bg-white/20 md:max-w-[260px]">
            <div
              key={`${tick}-${paused}`}
              className="bg-brand h-full"
              style={{ animation: paused || reduce.current ? "none" : `grow ${AUTOPLAY_MS}ms linear forwards`, width: paused ? "0%" : undefined }}
            />
          </div>
          <span className="w-14 text-right text-4xl font-extrabold tabular-nums">{String(order[0] + 1).padStart(2, "0")}</span>
        </div>
        <div className="container-x mt-4 flex gap-2 md:hidden">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show ${s.title.join(" ")}`}
              onClick={() => jumpTo(i)}
              className={`h-1.5 rounded-full transition-all ${i === order[0] ? "bg-brand w-8" : "w-4 bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      <span className="pointer-events-none absolute top-5 right-6 z-30 hidden rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] text-white/70 backdrop-blur md:block">
        {live === active.id ? "Live 3D · drag to rotate" : "Loading 3D…"}
      </span>
    </section>
  );
}
