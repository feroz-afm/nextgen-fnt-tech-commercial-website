import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { FacebookIcon } from "@/components/social-links";
import { TechIcon } from "@/components/tech-icon";
import { site } from "@/lib/site";
import { technologies } from "@/lib/technologies";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NextGen FNT Tech, A Fikron Group Company, explores emerging technologies and builds practical solutions through research, creativity and engineering.",
};

const approach = [
  { n: "01", title: "Explore", text: "Study emerging technologies and the problems they can help solve." },
  { n: "02", title: "Experiment", text: "Turn ideas into prototypes quickly, test them and learn from the results." },
  { n: "03", title: "Engineer", text: "Develop what works into reliable, well-built, practical solutions." },
  { n: "04", title: "Share", text: "Document what we learn and share progress openly as we grow." },
];

/** About: who we are, what we do, our approach, vision and mission. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title={<>Building the future through <span className="text-gradient">technology.</span></>}
        lead="NextGen FNT Tech is focused on exploring emerging technologies, developing innovative ideas, and building practical solutions through research, creativity, and engineering."
      />

      {/* Who we are */}
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2">
        <Reveal>
          <span className="kicker">Who we are</span>
          <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">A young technology company, {site.parent.replace("A ", "a ")}.</h2>
          <p className="mt-5 text-lg leading-relaxed text-mute">
            NextGen FNT Tech was founded by three Computer Science & Engineering students who share a passion for technology and
            innovation. We are part of the Fikron Group, and we started with one goal: to turn ideas into meaningful innovations.
          </p>
          <Link href="/founders" className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-pink">Meet the founders →</Link>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 p-3 backdrop-blur-md">
            <Image
              src="/images/fikron-banner.png"
              alt="Fikron Group and NextGen FNT Tech brand banner"
              width={960}
              height={421}
              className="rounded-[22px]"
            />
          </div>
        </Reveal>
      </section>

      {/* What we do */}
      <section className="container-x py-16">
        <Reveal>
          <span className="kicker">What we do</span>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">We explore six areas of technology.</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 80}>
              <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101827]/70 p-4 backdrop-blur-md">
                <TechIcon id={t.id} size={48} />
                <div>
                  <p className="font-semibold">{t.title}</p>
                  {t.comingSoon && <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-org">Coming soon</span>}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Our approach */}
      <section className="container-x py-16">
        <Reveal>
          <span className="kicker">Our approach</span>
          <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">Research, creativity and engineering.</h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {approach.map((a, i) => (
            <Reveal key={a.n} delay={i * 90} className="h-full">
              <li className="card h-full">
                <span className="text-gradient font-mono text-3xl font-medium">{a.n}</span>
                <h3 className="mt-3 text-xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{a.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Vision and mission */}
      <section className="container-x grid gap-6 py-16 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 p-10 backdrop-blur-md">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(0_200_255/0.3),transparent_65%)]" />
            <span className="kicker">Our vision</span>
            <p className="mt-5 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium sm:text-3xl">{site.vision}</p>
          </div>
        </Reveal>
        <Reveal delay={120} className="h-full">
          <div className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 p-10 backdrop-blur-md">
            <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(105_87_255/0.35),transparent_65%)]" />
            <span className="kicker">Our mission</span>
            <p className="mt-5 font-[family-name:var(--font-display)] text-2xl leading-snug font-medium sm:text-3xl">
              To explore emerging technologies, develop innovative ideas, and build practical solutions that make a real difference.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-mute">{site.name} · {site.tagline} · {site.parent}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">Work with us</Link>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FacebookIcon className="h-4 w-4" /> Follow us on Facebook
          </a>
        </div>
      </section>
    </>
  );
}
