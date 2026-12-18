import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { FacebookIcon } from "@/components/social-links";
import { hasDatabase } from "@/db";
import { emailHref, phoneHref, site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact NextGen FNT Tech by email at ${site.contact.email}, by phone at ${site.contact.phone}, or on Facebook.`,
};
export const dynamic = "force-dynamic";

const channels = [
  {
    label: "Email",
    value: site.contact.email,
    href: emailHref,
    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  },
  {
    label: "Phone",
    value: site.contact.phone,
    href: phoneHref,
    icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const formReady = hasDatabase();

  return (
    <>
      <PageHero
        kicker="Contact"
        title={<>Let&apos;s build <span className="text-gradient">together.</span></>}
        lead="Have an idea, a question or a collaboration in mind? Reach us directly or send a message."
      />
      <section className="container-x grid items-start gap-8 pb-20 lg:grid-cols-[1fr_380px]">
        <div className="rounded-[28px] border border-white/10 bg-[#101827]/70 p-6 backdrop-blur-md sm:p-10">
          <h2 className="text-2xl font-bold">Send a message</h2>
          {formReady ? (
            <p className="mt-2 mb-8 text-sm text-mute">Messages go straight to our team inbox.</p>
          ) : (
            <p className="mt-3 mb-8 rounded-xl border border-org/30 bg-org/5 px-4 py-3 text-sm text-mute">
              The online form is not connected yet. Until it is, please email us at{" "}
              <a href={emailHref} className="text-pink underline">{site.contact.email}</a>.
            </p>
          )}
          <ContactForm subject={topic?.slice(0, 120)} />
        </div>

        <div className="grid gap-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-[#101827]/70 p-5 backdrop-blur-md transition hover:border-pink/40"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-pink/30 bg-pink/10 text-pink">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  {c.icon}
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">{c.label}</span>
                <span className="block truncate font-semibold group-hover:text-pink">{c.value}</span>
              </span>
            </a>
          ))}
          <a
            href={site.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-3xl border border-white/10 bg-[#101827]/70 p-5 backdrop-blur-md transition hover:border-pink/40"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-pink/30 bg-pink/10 text-pink">
              <FacebookIcon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Facebook</span>
              <span className="block font-semibold group-hover:text-pink">NextGen FNT Tech</span>
            </span>
          </a>
          <div className="rounded-3xl border border-white/10 p-5 text-sm text-mute">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Location</p>
            <p className="mt-1 text-white">{site.contact.address}</p>
            <p className="mt-3">{site.name} · {site.parent}</p>
          </div>
        </div>
      </section>
    </>
  );
}
