"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/magnetic";
import { site } from "@/lib/site";
import type { InnovationSphere } from "./innovation-sphere";

const labels = [
  { text: "AI · ML", className: "top-[18%] right-[8%]" },
  { text: "COMPUTER VISION", className: "top-[44%] right-[2%]" },
  { text: "ROBOTICS", className: "bottom-[22%] right-[30%]" },
  { text: "SOFTWARE · WEB", className: "top-[12%] right-[38%]" },
];

/** Pure-CSS stand-in for the 3D sphere on devices without WebGL or with little power. */
function SphereFallback() {
  return (
    <div className="absolute top-1/2 right-[6%] aspect-square w-[min(46vw,560px)] -translate-y-1/2 max-lg:top-[30%] max-lg:right-1/2 max-lg:w-[78vw] max-lg:translate-x-1/2" aria-hidden="true">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#7ae7ff_0%,#00c8ff_18%,#1a2a6c_48%,#080b12_75%)] shadow-[0_0_120px_rgb(0_200_255/0.35)]" />
      <div className="absolute inset-[6%] rounded-full border border-pink/30 [transform:rotateX(70deg)]" />
      <div className="absolute inset-0 rounded-full border border-mag/30 [transform:rotateY(70deg)_rotateZ(30deg)]" />
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,transparent_55%,rgb(105_87_255/0.25)_70%,transparent_72%)]" />
    </div>
  );
}

/**
 * Home hero: headline, actions and an interactive 3D "innovation sphere".
 * Falls back to a CSS sphere where WebGL is missing or the device is low on power.
 */
export function HomeHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"loading" | "3d" | "fallback">("loading");

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (nav.hardwareConcurrency ?? 8) <= 2 && (nav.deviceMemory ?? 8) <= 2;
    if (lowPower) {
      setMode("fallback");
      return;
    }
    let sphere: InnovationSphere | null = null;
    let obs: ResizeObserver | null = null;
    let cancelled = false;
    import("./innovation-sphere")
      .then(({ InnovationSphere }) => {
        if (cancelled) return;
        try {
          const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          sphere = new InnovationSphere(el, { still });
          // Wide screens: sphere on the right. Tall screens: above the text.
          const fit = () => {
            const wide = el.clientWidth / Math.max(1, el.clientHeight) > 1.15;
            sphere?.setFocus(wide ? 0.22 : 0, wide ? 0 : 0.2);
          };
          obs = new ResizeObserver(fit);
          obs.observe(el);
          fit();
          setMode("3d");
        } catch {
          setMode("fallback");
        }
      })
      .catch(() => setMode("fallback"));
    return () => {
      cancelled = true;
      obs?.disconnect();
      sphere?.dispose();
    };
  }, []);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden lg:items-center" aria-label="Introduction">
      {/* Soft light behind the sphere */}
      <div className="pointer-events-none absolute top-1/2 right-[8%] -z-10 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(0_200_255/0.16),transparent_65%)] max-lg:top-[30%] max-lg:right-1/2 max-lg:translate-x-1/2" />
      <div ref={stageRef} className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${mode === "3d" ? "opacity-100" : "opacity-0"}`} />
      {mode === "fallback" && <SphereFallback />}

      {/* Floating technical labels around the sphere */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block" aria-hidden="true">
        {labels.map((l, i) => (
          <span
            key={l.text}
            className={`absolute ${l.className} rounded-full border border-white/10 bg-[#101827]/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-pink/90 backdrop-blur animate-[float_6s_ease-in-out_infinite]`}
            style={{ animationDelay: `${i * -1.4}s` }}
          >
            {l.text}
          </span>
        ))}
      </div>

      <div className="container-x relative pt-[50vh] pb-24 lg:pt-16 lg:pb-28">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#101827]/60 py-1.5 pr-4 pl-1.5 backdrop-blur animate-[fadeUp_.7s_ease_both]">
            <Image src="/images/logo.png" alt="" width={28} height={28} className="rounded-full" priority />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute sm:text-[11px] sm:tracking-[0.18em]">
              <span className="max-sm:hidden">{site.name} · </span>
              <span className="text-white">{site.parent}</span>
            </span>
          </div>

          <h1 className="mt-7 text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.98] font-bold">
            <span className="block animate-[fadeUp_.8s_.1s_ease_both]">Engineering Tomorrow.</span>
            <span className="text-gradient block w-fit pb-1 animate-[fadeUp_.8s_.22s_ease_both]">Innovating Today.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute animate-[fadeUp_.8s_.34s_ease_both] sm:text-xl">
            Exploring technology, developing innovative ideas, and building practical solutions for a smarter future.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-[fadeUp_.8s_.46s_ease_both]">
            <Magnetic>
              <Link href="/technologies" className="btn btn-primary">Explore Our Technologies</Link>
            </Magnetic>
            <Magnetic>
              <Link href="/projects" className="btn btn-ghost backdrop-blur">Discover Our Projects</Link>
            </Magnetic>
            <Link href="/contact" className="group inline-flex items-center gap-2 px-3 py-3 font-semibold text-white">
              Contact Us
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#focus"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute transition hover:text-white sm:flex"
        aria-label="Scroll to our focus areas"
      >
        <span className="relative h-10 w-6 rounded-full border border-white/30">
          <span className="absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-pink animate-[scrollDot_1.8s_ease-in-out_infinite]" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
      </a>
    </section>
  );
}
