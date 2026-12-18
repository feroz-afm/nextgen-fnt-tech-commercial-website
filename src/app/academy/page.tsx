import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { courses } from "@/lib/content";

export const metadata: Metadata = {
  title: "Academy",
  description: "Robotics, Arduino, IoT and AI courses, school workshops and lab setup by NextGen FNT Tech.",
};

const levelColor = { Beginner: "text-emerald-300 border-emerald-300/40", Intermediate: "text-org border-org/40", Advanced: "text-pink border-pink/40" };

const forSchools = [
  { title: "Robotics lab setup", text: "Kits, tools, furniture plan and installation for your school or university lab." },
  { title: "Workshops", text: "One-day and weekend workshops at your campus, for students or teachers." },
  { title: "Teacher training", text: "Train your teachers to run robotics and coding classes on their own." },
];

/** Academy: courses from `lib/content.ts`, plus workshops and lab setup for schools. */
export default function AcademyPage() {
  return (
    <>
      <PageHero
        kicker="NextGen Academy"
        title={<>Learn to <span className="text-gradient">build the future</span></>}
        lead="Hands-on robotics, electronics and AI courses. Every student builds a real project."
      />

      <section className="container-x grid gap-6 pb-16 md:grid-cols-2">
        {courses.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 120}>
            <article className="card flex h-full flex-col">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded-full border px-2.5 py-0.5 ${levelColor[c.level]}`}>{c.level}</span>
                <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-mute">{c.age}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold">{c.title}</h2>
              <p className="mt-2 text-mute">{c.summary}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                {c.topics.map((t) => (
                  <li key={t} className="rounded-lg border border-white/10 bg-[#101827]/70 backdrop-blur-md px-3 py-2">{t}</li>
                ))}
              </ul>
              <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div><dt className="inline text-mute">Duration: </dt><dd className="inline">{c.duration}</dd></div>
                <div><dt className="inline text-mute">Format: </dt><dd className="inline">{c.format}</dd></div>
                <div><dt className="inline text-mute">Fee: </dt><dd className="inline">Ask us</dd></div>
              </dl>
              <div className="mt-auto pt-6">
                <Link href={`/contact?type=course&topic=${encodeURIComponent(c.title)}`} className="btn btn-primary px-5 py-2.5 text-sm">Enrol or ask a question</Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
      <p className="container-x -mt-10 pb-16 text-xs text-mute">Sample course list: schedules and fees are confirmed when you enrol.</p>

      <section className="container-x py-16">
        <div className="bg-brand rounded-[28px] p-[1px]">
          <div className="rounded-[27px] bg-deep p-8 sm:p-12">
            <span className="kicker">For schools & universities</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Bring robotics to your campus</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {forSchools.map((f) => (
                <div key={f.title}>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-mute">{f.text}</p>
                </div>
              ))}
            </div>
            <Link href="/contact?type=lab" className="btn btn-primary mt-8">Plan a lab or workshop</Link>
          </div>
        </div>
      </section>
    </>
  );
}
