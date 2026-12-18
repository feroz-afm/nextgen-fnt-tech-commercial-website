import Image from "next/image";
import Link from "next/link";
import { ArtLayer } from "@/components/card-slider/project-art";
import { FounderCard } from "@/components/founder-card";
import { HomeHero } from "@/components/hero/home-hero";
import { Magnetic } from "@/components/magnetic";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TechCard } from "@/components/tech-card";
import { listPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { founders } from "@/lib/founders";
import { researchAreas } from "@/lib/research";
import { emailHref, phoneHref, site } from "@/lib/site";
import { technologies } from "@/lib/technologies";

export const dynamic = "force-dynamic";

/** Home: 3D hero, focus areas, who we are, research, founders, projects, news and contact. */
export default async function HomePage() {
  const posts = (await listPosts()).slice(0, 3);

  return (
    <>
      <HomeHero />

      {/* Focus areas */}
      <section id="focus" className="container-x scroll-mt-24 py-24">
        <SectionHeading
          kicker="What we focus on"
          title={<>Six areas. <span className="text-gradient">One direction.</span></>}
          lead="We explore technologies that shape the future, and turn ideas into practical, working solutions."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 90} className="h-full">
              <TechCard tech={t} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Who we are */}
      <section className="container-x py-24">
        <Reveal>
          <div className="relative grid items-center gap-12 overflow-hidden rounded-[32px] border border-white/10 bg-[#101827]/70 p-8 backdrop-blur-md sm:p-14 lg:grid-cols-[1.2fr_1fr]">
            <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgb(105_87_255/0.3),transparent_65%)]" />
            <div>
              <span className="kicker">Who we are</span>
              <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">
                Ideas become <span className="text-gradient">innovation</span> here.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mute">
                NextGen FNT Tech is focused on exploring emerging technologies, developing innovative ideas, and building practical
                solutions through research, creativity, and engineering.
              </p>
              <Link href="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-white hover:text-pink">
                More about us <span>→</span>
              </Link>
            </div>
            <figure className="relative rounded-3xl border border-white/10 bg-[#080b12]/70 p-8">
              <Image src="/images/logo.png" alt={`${site.name} logo`} width={64} height={64} className="rounded-2xl" />
              <blockquote className="mt-6 font-[family-name:var(--font-display)] text-xl leading-snug font-medium text-white sm:text-2xl">
                “{site.vision}”
              </blockquote>
              <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-pink">Our vision · {site.parent}</figcaption>
            </figure>
          </div>
        </Reveal>
      </section>

      {/* Research */}
      <section className="container-x py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="Research & innovation"
            title={<>Curious by <span className="text-gradient">design.</span></>}
            lead="The questions we want to explore, from intelligent systems to hands-on engineering."
          />
          <Link href="/research" className="btn btn-ghost">Explore research</Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {researchAreas.map((r, i) => (
            <Reveal key={r.id} delay={i * 80} className="h-full">
              <Link href={`/research#${r.id}`} className="group relative block h-full min-h-56 overflow-hidden rounded-3xl border border-white/10 transition hover:border-pink/40">
                <ArtLayer category={r.art} title={r.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="font-mono text-[10px] text-pink">0{i + 1}</span>
                  <h3 className="mt-1 text-base leading-snug font-semibold">{r.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founders */}
      <section className="container-x py-24">
        <SectionHeading
          center
          kicker="Founders"
          title={<>The people <span className="text-gradient">behind the ideas.</span></>}
          lead="Three Computer Science & Engineering students building NextGen FNT Tech together."
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 110} className="h-full">
              <FounderCard founder={f} index={i} compact />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/founders" className="btn btn-ghost">Meet the founders</Link>
        </div>
      </section>

      {/* Projects */}
      <section className="container-x py-24">
        <Reveal>
          <div className="grid items-center gap-10 rounded-[32px] border border-white/10 bg-[#101827]/70 p-8 backdrop-blur-md sm:p-12 lg:grid-cols-2">
            <div>
              <span className="kicker">Projects & portfolio</span>
              <h2 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">Our work is just beginning.</h2>
              <p className="mt-4 text-lg leading-relaxed text-mute">
                Projects across AI & ML, computer vision, robotics, software and the web will be published here as they take shape.
              </p>
              <Link href="/projects" className="btn btn-primary mt-7">Discover our projects</Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {["AI & ML", "Computer Vision", "Robotics", "Software", "Web Development", "Experimental"].map((c) => (
                <div key={c} className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                  <ArtLayer category={c} title={c} />
                  <span className="absolute inset-x-2 bottom-2 rounded-lg bg-black/45 px-2 py-1 text-center font-mono text-[9px] uppercase tracking-wider backdrop-blur">
                    {c}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* News */}
      {posts.length > 0 && (
        <section className="container-x py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading kicker="News & updates" title="Latest from NextGen FNT Tech" />
            <Link href="/news" className="btn btn-ghost">All updates</Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.id} delay={i * 90} className="h-full">
                <Link href={`/news/${p.slug}`} className="card block h-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-pink">{p.category}</span>
                    {p.isSample && <span className="rounded-full border border-org/40 px-2 font-mono text-[9px] uppercase text-org">Sample</span>}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-mute">{p.excerpt}</p>
                  <p className="mt-4 font-mono text-[11px] text-mute">{formatDate(p.createdAt)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Contact call to action */}
      <section className="container-x py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 p-10 text-center sm:p-16">
            <div className="bg-brand absolute inset-0 -z-10 opacity-20" />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgb(0_200_255/0.3),transparent_60%)]" />
            <span className="kicker">Let&apos;s talk</span>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-5xl">Have an idea? Let&apos;s build it together.</h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Magnetic>
                <Link href="/contact" className="btn btn-primary">Contact Us</Link>
              </Magnetic>
              <a href={emailHref} className="btn btn-ghost">{site.contact.email}</a>
              <a href={phoneHref} className="btn btn-ghost">{site.contact.phone}</a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
