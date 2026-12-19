import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import { HomeAbout } from "@/components/home/about";
import { HomeFounders } from "@/components/home/founders-preview";
import { HomeHero } from "@/components/home/hero";
import { HomeJourney } from "@/components/home/journey";
import { HomeResearch } from "@/components/home/research-preview";
import { HomeWork } from "@/components/home/work-preview";
import { InquiryPanel } from "@/components/inquiry-panel";
import { Reveal } from "@/components/reveal";
import { FacebookIcon } from "@/components/social-links";
import { TechCard } from "@/components/tech-card";
import { Section } from "@/components/ui/section";
import { listPosts } from "@/lib/data";
import { emailHref, phoneHref, site } from "@/lib/site";
import { technologies } from "@/lib/technologies";

export const dynamic = "force-dynamic";

/** Home: hero, who we are + 3D sphere, technologies, way of working, research, founders, work & news, contact. */
export default async function HomePage() {
  const posts = (await listPosts()).slice(0, 3);

  return (
    <>
      <HomeHero />
      <HomeAbout />

      <Section
        copy={{
          id: "technologies",
          eyebrow: "Technologies",
          title: "Six areas. One direction.",
          intro: "We explore technologies that shape the future, and turn ideas into practical, working solutions.",
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 80} className="h-full">
              <TechCard tech={t} index={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      <HomeJourney />
      <HomeResearch />
      <HomeFounders />
      <HomeWork posts={posts} />

      <Section
        copy={{
          id: "contact",
          eyebrow: "Contact",
          title: "Start a conversation.",
          intro: "Pick what you would like to talk about and we will prepare an email for you. Or call us, message us on Facebook, or use the contact form.",
        }}
      >
        <InquiryPanel />
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={phoneHref} className="foot-chip c1 focus-ring">
            <Phone size={15} aria-hidden /> {site.contact.phone}
          </a>
          <a href={emailHref} className="foot-chip c0 focus-ring">
            <Mail size={15} aria-hidden /> {site.contact.email}
          </a>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="foot-chip c3 focus-ring">
            <FacebookIcon className="h-4 w-4" /> Facebook
          </a>
          <Link href="/contact" className="foot-chip c2 focus-ring">
            <T>Contact form</T>
          </Link>
        </div>
      </Section>
    </>
  );
}
