import T from "@/i18n/T";

type Tone = "ok" | "warn" | "muted" | "accent" | "blue";

const TONES: Record<Tone, string> = {
  ok: "border-teal/50 text-teal",
  warn: "border-amber-600/50 text-amber-700",
  muted: "border-line text-muted",
  accent: "border-accent/50 text-accent-text",
  blue: "border-accent2/50 text-accent2",
};

/** Small mono status label, e.g. "Exploring", "Coming soon", "Placeholder", "Sample". */
export function Badge({ tone = "muted", children }: { tone?: Tone; children: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border bg-surface/80 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-telemetry ${TONES[tone]}`}
    >
      <T>{children}</T>
    </span>
  );
}
