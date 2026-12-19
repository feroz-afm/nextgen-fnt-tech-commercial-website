import T from "@/i18n/T";

/** Slow horizontal ticker. The list is repeated so the loop has no gap. Pauses on hover and in calm mode. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-surface/60 py-4" role="group" aria-label={items.join(". ")}>
      <div aria-hidden className="marquee-track flex w-max gap-10 font-mono text-sm whitespace-nowrap text-muted uppercase tracking-telemetry">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <T>{t}</T>
            <span className={`h-1.5 w-1.5 rounded-full ${i % 3 === 0 ? "bg-accent" : i % 3 === 1 ? "bg-accent2" : "bg-teal"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
