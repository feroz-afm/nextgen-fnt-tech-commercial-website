"use client";

import { MousePointer2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import T from "@/i18n/T";
import { useCalm } from "@/lib/preferences";
import type { InnovationSphere } from "./innovation-sphere";

const tags = [
  { text: "AI · ML", className: "top-[10%] left-[8%]" },
  { text: "VISION", className: "top-[18%] right-[8%]" },
  { text: "ROBOTICS", className: "bottom-[24%] left-[6%]" },
  { text: "SOFTWARE · WEB", className: "bottom-[16%] right-[8%]" },
];

/** CSS stand-in where WebGL is missing or the device is low on power. */
function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative aspect-square w-[62%]">
        <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#ffd2b0_0%,#ff8a3d_22%,#2a4fb8_55%,#081b3a_78%)] shadow-[0_0_90px_rgb(255_138_61/0.35)]" />
        <div className="absolute inset-[4%] rounded-full border border-[#ff8a3d]/40 [transform:rotateX(70deg)]" />
        <div className="absolute inset-0 rounded-full border border-[#4f7dff]/40 [transform:rotateY(70deg)_rotateZ(30deg)]" />
      </div>
    </div>
  );
}

/**
 * Dark card (Phitron-style contrast on the light page) holding the interactive 3D innovation sphere:
 * a neural network of nodes with travelling signals and orbit rings that leans towards the mouse.
 */
export function SphereCard({ className = "" }: { className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<InnovationSphere | null>(null);
  const [mode, setMode] = useState<"loading" | "3d" | "fallback">("loading");
  const calm = useCalm();

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const nav = navigator as Navigator & { deviceMemory?: number };
    if ((nav.hardwareConcurrency ?? 8) <= 2 && (nav.deviceMemory ?? 8) <= 2) {
      setMode("fallback");
      return;
    }
    let cancelled = false;
    import("./innovation-sphere")
      .then(({ InnovationSphere }) => {
        if (cancelled) return;
        try {
          const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          sphereRef.current = new InnovationSphere(el, { still });
          sphereRef.current.paused = document.documentElement.dataset.calm === "true";
          setMode("3d");
        } catch {
          setMode("fallback");
        }
      })
      .catch(() => setMode("fallback"));
    return () => {
      cancelled = true;
      sphereRef.current?.dispose();
      sphereRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (sphereRef.current) sphereRef.current.paused = calm;
  }, [calm]);

  return (
    <figure
      data-tilt="0"
      className={`relative isolate overflow-hidden rounded-[1.75rem] border border-[#1d3a6b] bg-night shadow-[0_40px_80px_-30px_rgb(8_27_58/0.6)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgb(79_125_255/0.28),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div ref={stage} className={`absolute inset-0 transition-opacity duration-1000 ${mode === "3d" ? "opacity-100" : "opacity-0"}`} />
      {mode === "fallback" ? <Fallback /> : null}
      {mode === "loading" ? (
        <p className="absolute inset-0 grid place-items-center font-mono text-xs text-white/60 uppercase tracking-telemetry" role="status">
          <span className="animate-pulse">
            <T>Preparing 3D scene</T>
          </span>
        </p>
      ) : null}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
        {tags.map((t, i) => (
          <span
            key={t.text}
            className={`absolute ${t.className} animate-float rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-white/80 backdrop-blur`}
            style={{ animationDelay: `${i * -1.5}s` }}
          >
            {t.text}
          </span>
        ))}
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-white/10 bg-night/70 px-5 py-3 text-xs text-white/70 backdrop-blur">
        <span className="inline-flex items-center gap-2">
          <MousePointer2 size={14} aria-hidden className="text-[#ff8a3d]" />
          <T>Move your mouse: the sphere follows you</T>
        </span>
        <span className="font-mono uppercase tracking-telemetry text-white/45">
          <T>Illustration</T>
        </span>
      </figcaption>
    </figure>
  );
}
