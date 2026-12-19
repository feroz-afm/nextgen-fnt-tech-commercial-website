import { bn } from "./bn";

/**
 * Bilingual text with no client JavaScript. When a Bangla translation exists, both versions are rendered and CSS shows
 * the one that matches <html data-lang>. With no translation the English text shows in both modes, so a missing entry
 * never leaves a hole on the page. (Same approach as the ASD Behavior Analysis BD site.)
 */
export function tr(en: string): string | undefined {
  return bn[en];
}

const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

/** `vars` fills {name} slots in both languages: <T vars={{ n: 3 }}>{"{n} founders"}</T>. */
export default function T({ children, vars }: { children: string; vars?: Record<string, string | number> }) {
  const b = bn[children];
  if (!b) return <>{fill(children, vars)}</>;
  return (
    <>
      <span data-l="en">{fill(children, vars)}</span>
      <span data-l="bn" lang="bn">
        {fill(b, vars)}
      </span>
    </>
  );
}

/** Bangla digits for numbers shown in Bangla mode. */
export function bnDigits(s: string | number): string {
  return String(s).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
}

/** A number that shows Bangla digits in Bangla mode. */
export function N({ children }: { children: string | number }) {
  return (
    <>
      <span data-l="en">{children}</span>
      <span data-l="bn" lang="bn">
        {bnDigits(children)}
      </span>
    </>
  );
}
