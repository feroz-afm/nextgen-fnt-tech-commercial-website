import type { ReactNode } from "react";

/** Kicker + title + optional lead, used at the top of page sections. */
export function SectionHeading({
  kicker,
  title,
  lead,
  center = false,
}: {
  kicker: string;
  title: ReactNode;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="kicker inline-flex items-center gap-2">
        <span className="bg-brand h-px w-6" />
        {kicker}
      </span>
      <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-5xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-mute">{lead}</p>}
    </div>
  );
}
