import type { ReactNode } from "react";

export function PageHero({ kicker, title, lead }: { kicker: string; title: ReactNode; lead?: string }) {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-14 text-center">
      {/* Hex pattern fading out from the centre, with a soft brand glow. */}
      <div className="hex-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_40%,#000_10%,transparent_75%)]" />
      <div className="absolute top-0 left-1/2 -z-10 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(0_200_255/0.22),transparent_70%)] blur-2xl" />
      <div className="container-x">
        <span className="inline-block rounded-full border border-white/10 bg-[#101827]/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-pink backdrop-blur">
          {kicker}
        </span>
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl">{title}</h1>
        {lead && <p className="mx-auto mt-5 max-w-2xl text-lg text-mute">{lead}</p>}
      </div>
    </section>
  );
}
