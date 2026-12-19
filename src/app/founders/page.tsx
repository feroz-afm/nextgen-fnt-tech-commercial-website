import { Users } from "lucide-react";
import type { Metadata } from "next";
import T from "@/i18n/T";
import { FounderCard } from "@/components/founder-card";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { founders } from "@/lib/founders";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founders & Team",
  description: "Meet the founders of NextGen FNT Tech: Md Feroz Ahmed, Md Toufic Hasan and Md Naim Babu.",
};

/** Founders & Team: three equal cards with the founders' names, roles and photos. */
export default function FoundersPage() {
  return (
    <PageShell
      crumb="Founders"
      tint="orange"
      icon={<Users size={34} strokeWidth={1.6} />}
      eyebrow="Founders & team"
      title="The minds behind NextGen FNT Tech."
      intro="NextGen FNT Tech was founded by three Computer Science & Engineering students with a shared passion for technology and innovation."
    >
      <section className="page-x pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 120} className="h-full">
              <FounderCard founder={f} index={i} />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center font-mono text-sm text-muted uppercase tracking-telemetry">
          {site.name} · <T>{site.parent}</T>
        </p>
      </section>
    </PageShell>
  );
}
