import { Building2, Eye, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import T, { N } from "@/i18n/T";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { TechIcon } from "@/components/tech-icon";
import { Block } from "@/components/ui/section";
import { site } from "@/lib/site";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NextGen FNT Tech, A Fikron Group Company, explores emerging technologies and builds practical solutions through research, creativity and engineering.",
};

const approach = [
  { title: "Explore", text: "Study emerging technologies and the problems they can help solve." },
  { title: "Experiment", text: "Turn ideas into prototypes quickly, test them and learn from the results." },
  { title: "Engineer", text: "Develop what works into reliable, well-built, practical solutions." },
  { title: "Share", text: "Document what we learn and share progress openly as we grow." },
];

/** About: who we are, what we do, our approach, vision and mission. */
export default function AboutPage() {
  return (
    <PageShell
      crumb="About"
      tint="orange"
      icon={<Building2 size={34} strokeWidth={1.6} />}
      eyebrow="About us"
      title="Building the future through technology."
      intro="NextGen FNT Tech is focused on exploring emerging technologies, developing innovative ideas, and building practical solutions through research, creativity, and engineering."
    >
      <Block title="Who we are">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-8 text-muted">
              <T>{"NextGen FNT Tech was founded by three Computer Science & Engineering students who share a passion for technology and innovation. We are part of the Fikron Group, and we started with one goal: to turn ideas into meaningful innovations."}</T>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="foot-chip c0">
                <T>{site.parent}</T>
              </span>
              <span className="foot-chip c1">
                <Users size={15} aria-hidden /> <N>3</N> <T>founders</T>
              </span>
            </div>
            <Link href="/founders" className="btn focus-ring mt-8">
              <T>Meet the founders</T>
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="panel no-rim overflow-hidden p-2" data-tilt="6">
              <Image
                src="/images/fikron-banner.png"
                alt="Fikron Group and NextGen FNT Tech brand banner"
                width={960}
                height={421}
                className="rounded-xl"
              />
            </div>
          </Reveal>
        </div>
      </Block>

      <Block title="What we do" intro="We work in six areas of technology." muted>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 70}>
              <li>
                <Link href={`/technologies#${t.id}`} className="panel flex items-center gap-4 p-4">
                  <TechIcon id={t.id} size={20} />
                  <span>
                    <span className="block font-semibold">
                      <T>{t.title}</T>
                    </span>
                    {t.comingSoon ? (
                      <span className="font-mono text-[0.7rem] text-amber-700 uppercase tracking-telemetry">
                        <T>Coming soon</T>
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </Block>

      <Block title="Our approach" intro="Research, creativity and engineering, in four steps.">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="h-full">
              <li className="panel h-full p-6">
                <span className="num-chip">
                  <N>{`0${i + 1}`}</N>
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  <T>{a.title}</T>
                </h3>
                <p className="mt-2 leading-7 text-muted">
                  <T>{a.text}</T>
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Block>

      <Block title="Vision and mission" muted>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="panel h-full p-8 sm:p-10">
              <span className="icon-chip c1">
                <Eye size={22} aria-hidden />
              </span>
              <p className="eyebrow mt-6">
                <T>Our vision</T>
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium sm:text-3xl">
                <T>{site.vision}</T>
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <div className="panel h-full p-8 sm:p-10">
              <span className="icon-chip c0">
                <Target size={22} aria-hidden />
              </span>
              <p className="eyebrow mt-6">
                <T>Our mission</T>
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium sm:text-3xl">
                <T>To explore emerging technologies, develop innovative ideas, and build practical solutions that make a real difference.</T>
              </p>
            </div>
          </Reveal>
        </div>
      </Block>
    </PageShell>
  );
}
