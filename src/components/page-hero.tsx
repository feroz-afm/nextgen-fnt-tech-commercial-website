import type { ReactNode } from "react";

export function PageHero({ kicker, title, lead }: { kicker: string; title: ReactNode; lead?: string }) {
  return (
    <section className="container-x pt-20 pb-10 text-center">
      <span className="kicker">{kicker}</span>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-lg text-mute">{lead}</p>}
    </section>
  );
}
