import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { FacebookIcon } from "@/components/social-links";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const steps = [
  { n: "1", title: "Research", text: "We start with the problem and study what already exists before we build." },
  { n: "2", title: "Prototype", text: "We build a working version quickly and test it with real users." },
  { n: "3", title: "Deliver", text: "We finish, support and improve the solution after launch." },
];

/** About page: company intro, vision, how we work and a Facebook follow button. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title={<>Ideas Into <span className="text-gradient">Innovation</span></>}
        lead="NextGen FNT Tech is a Fikron Group company. We explore technology, develop innovative ideas, and build practical solutions."
      />

      <section className="container-x grid items-center gap-12 py-12 md:grid-cols-2">
        <div>
          <span className="kicker">Our vision</span>
          <h2 className="mt-3 text-3xl font-bold">Turn ideas into meaningful innovation</h2>
          <p className="mt-4 text-mute">
            We transform ideas into meaningful innovations through technology, creativity, research, and engineering.
          </p>
          <ul className="mt-6 grid gap-3 text-mute">
            <li>• Research first, so every build starts from a real problem.</li>
            <li>• Prototype quickly and test with real users.</li>
            <li>• Deliver working products, not just demos.</li>
          </ul>
        </div>
        <Image src="/images/fikron-banner.png" alt="Fikron Group banner" width={960} height={421} className="rounded-3xl border border-white/10" />
      </section>

      <section className="container-x py-16 text-center">
        <span className="kicker">How we work</span>
        <h2 className="mt-3 text-3xl font-bold">Research, build, deliver</h2>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
          {steps.map((s) => (
            <article key={s.n} className="card">
              <div className="bg-brand mb-5 grid h-12 w-12 place-items-center rounded-2xl font-bold">{s.n}</div>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-mute">{s.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">Work with us</Link>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FacebookIcon className="h-4 w-4" /> Follow us on Facebook
          </a>
        </div>
      </section>
    </>
  );
}
