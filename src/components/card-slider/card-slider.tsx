"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArtLayer } from "./project-art";

export type SlideItem = {
  id: number | string;
  title: string;
  category: string;
  description: string;
  image?: string | null;
  href?: string | null;
};

const VISIBLE_CARDS = 3;
const AUTOPLAY_MS = 6000;

/**
 * Full-width slider where the next card grows out of the card row and becomes
 * the background (the "animated cards opening" effect).
 */
export function CardSlider({ items, kicker = "Our work" }: { items: SlideItem[]; kicker?: string }) {
  const [order, setOrder] = useState(() => items.map((_, i) => i));
  // The slide that just left the background jumps to the end of the row without animating.
  const [recycled, setRecycled] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const busy = useRef(false);

  const next = useCallback(() => {
    if (busy.current || items.length < 2) return;
    busy.current = true;
    setOrder((o) => {
      setRecycled(o[0]);
      return [...o.slice(1), o[0]];
    });
    setTick((t) => t + 1);
    setTimeout(() => {
      setRecycled(null);
      busy.current = false;
    }, 900);
  }, [items.length]);

  const prev = useCallback(() => {
    if (busy.current || items.length < 2) return;
    busy.current = true;
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    setTick((t) => t + 1);
    setTimeout(() => (busy.current = false), 900);
  }, [items.length]);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [paused, next, tick, items.length]);

  if (items.length === 0) return null;
  const active = items[order[0]];

  // Slot 0 is the full background; slots 1..n are cards along the bottom right.
  const slotStyle = (slot: number): React.CSSProperties => {
    if (slot === 0) return { left: "0%", top: "0%", width: "100%", height: "100%", borderRadius: 0, zIndex: 1 };
    const k = slot - 1;
    return {
      left: `calc(52% + ${k} * (min(15vw, 190px) + 18px))`,
      top: "46%",
      width: "min(15vw, 190px)",
      height: "min(21vw, 270px)",
      borderRadius: 18,
      zIndex: 10 + slot,
      opacity: slot > VISIBLE_CARDS ? 0 : 1,
    };
  };

  return (
    <section
      className="relative h-[86vh] min-h-[560px] w-full overflow-hidden bg-deep"
      aria-roledescription="carousel"
      aria-label="Projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {order.map((itemIndex, slot) => {
        const item = items[itemIndex];
        const isRecycled = itemIndex === recycled;
        return (
          <div
            key={item.id}
            className={`absolute overflow-hidden shadow-[0_20px_50px_rgb(0_0_0/0.5)] ${
              isRecycled ? "" : "transition-[left,top,width,height,border-radius,opacity] duration-[850ms] ease-[cubic-bezier(.7,0,.2,1)]"
            } ${slot === 0 ? "" : "hidden md:block"}`}
            style={{ ...slotStyle(slot), ...(isRecycled ? { opacity: 0 } : null) }}
            aria-hidden={slot !== 0}
          >
            <ArtLayer category={item.category} title={item.title} image={item.image} />
            {slot !== 0 && (
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4">
                <span className="text-[10px] uppercase tracking-widest text-white/70">{item.category}</span>
                <strong className="mt-1 text-sm leading-tight">{item.title}</strong>
              </div>
            )}
          </div>
        );
      })}

      {/* Shade the background so the text reads well. */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-black/75 via-black/30 to-transparent" />

      <div className="relative z-20 flex h-full items-center">
        <div className="container-x">
          <div key={active.id} className="max-w-md">
            <span className="kicker animate-[fadeUp_.6s_.2s_ease_both]">{kicker}</span>
            <p className="mt-4 text-sm text-mute animate-[fadeUp_.6s_.3s_ease_both]">{active.category}</p>
            <h2 className="mt-2 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight animate-[fadeUp_.7s_.35s_ease_both] sm:text-6xl">
              {active.title}
            </h2>
            <p className="mt-5 text-mute animate-[fadeUp_.7s_.45s_ease_both]">{active.description}</p>
            <div className="mt-7 flex flex-wrap gap-3 animate-[fadeUp_.7s_.55s_ease_both]">
              {active.href && (
                <a href={active.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-5 py-2.5 text-sm">
                  Watch demo
                </a>
              )}
              <Link href="/contact?type=quote" className="btn btn-ghost px-5 py-2.5 text-sm">
                Build something similar
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-8 left-0 z-20">
        <div className="container-x flex items-center gap-4 md:justify-end">
          <button type="button" onClick={prev} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/20 backdrop-blur hover:border-pink">‹</button>
          <button type="button" onClick={next} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/20 backdrop-blur hover:border-pink">›</button>
          <div className="h-0.5 w-40 overflow-hidden rounded bg-white/20">
            <div
              key={`${tick}-${paused}`}
              className="bg-brand h-full"
              style={{ animation: paused ? "none" : `grow ${AUTOPLAY_MS}ms linear forwards`, width: paused ? "0%" : undefined }}
            />
          </div>
          <span className="text-2xl font-bold tabular-nums">{String(order[0] + 1).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
