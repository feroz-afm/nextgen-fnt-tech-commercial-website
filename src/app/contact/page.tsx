import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import T from "@/i18n/T";
import { InquiryPanel } from "@/components/inquiry-panel";
import { PageShell } from "@/components/page-shell";
import { FacebookIcon } from "@/components/social-links";
import { Block } from "@/components/ui/section";
import { hasDatabase } from "@/db";
import { emailHref, phoneHref, site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact NextGen FNT Tech by email at ${site.contact.email}, by phone at ${site.contact.phone}, or on Facebook.`,
};
export const dynamic = "force-dynamic";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const formReady = hasDatabase();

  const channels = [
    { icon: <Mail className="h-5 w-5" />, label: "Email", value: site.contact.email, href: emailHref },
    { icon: <Phone className="h-5 w-5" />, label: "Phone", value: site.contact.phone, href: phoneHref },
    { icon: <FacebookIcon className="h-5 w-5" />, label: "Facebook", value: "NextGen FNT Tech", href: site.social.facebook, external: true },
    { icon: <MapPin className="h-5 w-5" />, label: "Location", value: site.contact.address },
  ];

  return (
    <PageShell
      crumb="Contact"
      tint="teal"
      icon={<MessageSquare size={34} strokeWidth={1.6} />}
      eyebrow="Contact"
      title="Let's build together."
      intro="Have a project in mind? Reach us directly or send a message, and we will get back to you."
      cta={false}
    >
      <section className="page-x grid items-start gap-8 pb-20 lg:grid-cols-[1fr_22rem]">
        <div className="panel p-6 sm:p-9" data-tilt="0">
          <h2 className="text-2xl font-semibold">
            <T>Send a message</T>
          </h2>
          {formReady ? (
            <p className="mt-2 mb-8 text-sm text-muted">
              <T>Messages go straight to our team inbox.</T>
            </p>
          ) : (
            <p className="mt-3 mb-8 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <T>The online form is not connected yet. Until it is, please email us at</T>{" "}
              <a href={emailHref} className="font-semibold underline">
                {site.contact.email}
              </a>
            </p>
          )}
          <ContactForm subject={topic?.slice(0, 120)} />
        </div>

        <ul className="grid gap-3">
          {channels.map((c, i) => {
            const body = (
              <>
                <span className="foot-ico" aria-hidden>
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[0.68rem] uppercase tracking-telemetry opacity-70">
                    <T>{c.label}</T>
                  </span>
                  <span className="block font-semibold break-all">
                    <T>{c.value}</T>
                  </span>
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`focus-ring foot-card c${i % 4}`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={`foot-card c${i % 4}`}>{body}</div>
                )}
              </li>
            );
          })}
          <li className="panel no-rim mt-2 p-5 text-sm text-muted">
            {site.name} · <T>{site.parent}</T>
          </li>
        </ul>
      </section>

      <Block title="Or prepare an email" intro="Pick a topic and we will write the first lines for you." muted>
        <InquiryPanel />
      </Block>
    </PageShell>
  );
}
