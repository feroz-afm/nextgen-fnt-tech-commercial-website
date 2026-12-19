"use client";

import { Leaf } from "lucide-react";
import T from "@/i18n/T";
import { setCalm, useCalm } from "@/lib/preferences";

/** Floating "Calm mode" switch: stops animation, 3D motion and hover effects across the site. */
export function CalmToggle() {
  const calm = useCalm();
  return (
    <button
      type="button"
      aria-pressed={calm}
      onClick={() => setCalm(!calm)}
      title="Calm mode: stop animations"
      className={`focus-ring fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border px-3 py-3 sm:px-4 sm:py-2 text-sm font-semibold shadow-soft backdrop-blur-xl transition-colors sm:right-6 sm:bottom-6 ${
        calm ? "border-teal bg-teal text-white" : "border-line bg-surface/85 text-fg hover:border-accent"
      }`}
    >
      <Leaf size={15} aria-hidden />
      <span className="sr-only sm:not-sr-only">
        <T>Calm mode</T>
      </span>
    </button>
  );
}
