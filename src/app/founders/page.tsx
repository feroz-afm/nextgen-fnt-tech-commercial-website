import type { Metadata } from "next";
import Link from "next/link";
import { FounderCard } from "@/components/founder-card";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { founders } from "@/lib/founders";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founders & Team",
  description: "Meet the co-founders of NextGen FNT Tech: Md Feroz Ahmed, Md Toufic Hasan and Md Naim Babu.",
};

/** Founders & Team: three equal cards with the founders' names, roles and photos. */
export default function FoundersPage() {
  return (
    <>
      <PageHero
        kicker="Founders & team"
        title={<>The minds behind <span className="text-gradient">NextGen FNT Tech.</span></>}
        lead="NextGen FNT Tech was founded by three Computer Science & Engineering students with a shared passion for technology and innovation."
      />
      <section className="container-x pb-16">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 120} className="h-full">
              <FounderCard founder={f} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-mute">{site.name} · {site.parent}</p>
        <h2 className="mt-4 text-3xl font-bold">Want to talk to the team?</h2>
        <Link href="/contact" className="btn btn-primary mt-6">Contact us</Link>
      </section>
    </>
  );
}
