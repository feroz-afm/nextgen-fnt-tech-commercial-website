import Link from "next/link";
import { TechIcon } from "@/components/tech-icon";
import { TiltCard } from "@/components/tilt-card";
import type { Technology } from "@/lib/technologies";

/** Interactive technology card with tilt, icon, description and a Learn More link. */
export function TechCard({ tech, index, href }: { tech: Technology; index: number; href?: string }) {
  return (
    <TiltCard className="h-full rounded-3xl">
      <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#101827]/80 p-7 backdrop-blur-md transition-colors duration-300 group-hover/tilt:border-pink/40">
        <div className="flex items-start justify-between">
          <TechIcon id={tech.id} />
          <span className="font-mono text-xs text-mute">0{index + 1}</span>
        </div>
        <h3 className="mt-6 text-xl font-semibold leading-snug">{tech.title}</h3>
        {tech.comingSoon && (
          <span className="mt-3 w-fit rounded-full border border-org/50 bg-org/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-org">
            Coming Soon
          </span>
        )}
        <p className="mt-3 text-sm leading-relaxed text-mute">{tech.description}</p>
        <Link
          href={href ?? `/technologies#${tech.id}`}
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white transition group-hover/tilt:text-pink"
          aria-label={`Learn more about ${tech.title}`}
        >
          Learn More <span className="transition group-hover/tilt:translate-x-1">→</span>
        </Link>
      </article>
    </TiltCard>
  );
}
