import { GraduationCap } from "lucide-react";
import Image from "next/image";
import T, { N } from "@/i18n/T";
import type { Founder } from "@/lib/founders";

/** Founder card (ASD team-card style): portrait with zoom on hover, role, name and department. */
export function FounderCard({ founder, index }: { founder: Founder; index: number }) {
  return (
    <article data-tilt="7" className="panel group flex h-full min-w-0 flex-col p-5">
      <div className="relative overflow-hidden rounded-xl border border-line bg-raised">
        <Image
          src={founder.photo}
          alt={`Portrait of ${founder.name}, ${founder.role} of NextGen FNT Tech`}
          width={800}
          height={1000}
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
          className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 font-mono text-[0.68rem] text-accent-text uppercase tracking-telemetry shadow-soft">
          <T>Founder</T> <N>{String(index + 1).padStart(2, "0")}</N>
        </span>
      </div>
      <p className="mt-6 font-mono text-[0.72rem] font-medium text-accent-text uppercase tracking-telemetry">
        <T>{founder.role}</T>
      </p>
      <h3 className="mt-2 text-2xl leading-snug font-semibold tracking-tight">{founder.name}</h3>
      <p className="mt-4 flex items-center gap-2.5 border-t border-line pt-4 text-[0.95rem] text-muted">
        <GraduationCap size={17} aria-hidden className="shrink-0 text-accent2" />
        <T>{founder.department}</T>
      </p>
    </article>
  );
}
