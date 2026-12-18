import Image from "next/image";
import type { Founder } from "@/lib/founders";
import { TiltCard } from "@/components/tilt-card";

/** Premium founder profile: portrait with blue lighting, name, role and department. */
export function FounderCard({ founder, index, compact = false }: { founder: Founder; index: number; compact?: boolean }) {
  return (
    <TiltCard className="h-full rounded-[28px]">
      <article className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/80 p-3 backdrop-blur-md transition-colors duration-300 group-hover/tilt:border-pink/40">
        {/* Gradient frame light */}
        <div className="bg-brand pointer-events-none absolute -inset-px -z-10 rounded-[28px] opacity-0 blur-md transition-opacity duration-500 group-hover/tilt:opacity-40" />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
          <Image
            src={founder.photo}
            alt={`Portrait of ${founder.name}, ${founder.role} of NextGen FNT Tech`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition duration-700 ease-out group-hover/tilt:scale-[1.04]"
          />
          {/* Blue light and dark fade so the name reads well */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgb(0_200_255/0.28),transparent_55%)] mix-blend-screen" />
          <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white/80 backdrop-blur">
            FOUNDER 0{index + 1}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3 className={`font-bold text-white ${compact ? "text-xl" : "text-2xl"}`}>{founder.name}</h3>
            <p className="mt-1 text-sm font-semibold text-pink">{founder.role}</p>
          </div>
        </div>
        {!compact && (
          <div className="flex items-center gap-3 px-3 pt-4 pb-2">
            <span className="bg-brand h-8 w-1 rounded-full" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Department</p>
              <p className="text-sm font-medium text-white">{founder.department}</p>
            </div>
          </div>
        )}
      </article>
    </TiltCard>
  );
}
