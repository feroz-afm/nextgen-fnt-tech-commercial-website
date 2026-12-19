"use client";

import { useSyncExternalStore } from "react";
import { KEYS, type Lang } from "./preference-keys";

export type { Lang };

/**
 * Visitor preferences live on <html> (set before first paint by the script in layout.tsx):
 * data-calm="true|false" and data-lang="en|bn". CSS reads them directly; React subscribes here.
 * Storage is best-effort: it can throw in private windows.
 */

function observe(attr: string) {
  return (onChange: () => void) => {
    const mo = new MutationObserver(onChange);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: [attr] });
    return () => mo.disconnect();
  };
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* blocked storage: the choice lasts for this visit */
  }
}

export function setCalm(on: boolean) {
  document.documentElement.setAttribute("data-calm", String(on));
  save(KEYS.calm, String(on));
}

export function setLang(lang: Lang) {
  const d = document.documentElement;
  d.setAttribute("data-lang", lang);
  d.setAttribute("lang", lang);
  save(KEYS.lang, lang);
}

export function useCalm(): boolean {
  return useSyncExternalStore(
    observe("data-calm"),
    () => document.documentElement.getAttribute("data-calm") === "true",
    () => false,
  );
}

export function useLang(): Lang {
  return useSyncExternalStore(
    observe("data-lang"),
    () => (document.documentElement.getAttribute("data-lang") === "bn" ? "bn" : "en"),
    () => "en",
  );
}
