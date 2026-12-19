"use client";

import { Languages } from "lucide-react";
import { setLang, useLang } from "@/lib/preferences";

/** English / বাংলা switch. The choice is saved in this browser. */
export function LangToggle() {
  const lang = useLang();
  const base = "focus-ring rounded-full px-2 py-1 sm:px-2.5 text-xs font-semibold transition-colors";
  return (
    <div role="group" aria-label="Language" className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface/70 p-0.5">
      <Languages size={14} aria-hidden className="ml-1.5 hidden text-muted sm:block" />
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        className={`${base} ${lang === "en" ? "bg-accent text-on-accent" : "text-muted hover:text-fg"}`}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={lang === "bn"}
        onClick={() => setLang("bn")}
        lang="bn"
        className={`${base} ${lang === "bn" ? "bg-accent text-on-accent" : "text-muted hover:text-fg"}`}
      >
        বাংলা
      </button>
    </div>
  );
}
