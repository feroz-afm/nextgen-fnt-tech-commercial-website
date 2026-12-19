import Link from "next/link";
import T from "@/i18n/T";
import { FounderCard } from "@/components/founder-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/ui/section";
import { founders } from "@/lib/founders";

/** The three founders, equal cards. */
export function HomeFounders() {
  return (
    <Section
      copy={{
        id: "founders",
        eyebrow: "Founders",
        title: "The people behind the ideas.",
        intro: "Three Computer Science & Engineering students who founded NextGen FNT Tech together.",
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {founders.map((f, i) => (
          <Reveal key={f.name} delay={i * 110} className="h-full">
            <FounderCard founder={f} index={i} />
          </Reveal>
        ))}
      </div>
      <div className="mt-10">
        <Link href="/founders" className="btn focus-ring">
          <T>Meet the founders</T>
        </Link>
      </div>
    </Section>
  );
}
