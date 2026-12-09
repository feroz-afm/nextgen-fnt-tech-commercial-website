import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";
import { FacebookIcon } from "@/components/social-links";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact & quote" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; product?: string; topic?: string }>;
}) {
  const { type, product, topic } = await searchParams;
  const types = ["quote", "partnership", "demo", "course", "lab"];
  const defaultType = type && types.includes(type) ? type : "general";
  const whatsapp = site.contact.whatsapp.replace(/[^0-9]/g, "");

  return (
    <>
      <PageHero
        kicker="Contact"
        title={<>Let&apos;s build <span className="text-gradient">together</span></>}
        lead="Send us a message, or request a quote for a custom project."
      />
      <section className="container-x grid items-start gap-10 py-8 md:grid-cols-[1fr_320px]">
        <ContactForm defaultType={defaultType} product={product} topic={topic?.slice(0, 120)} />
        <div className="grid gap-4">
          <div className="card">
            <h3 className="font-bold">Email</h3>
            <p className="mt-1 text-sm text-mute">{site.contact.email}</p>
          </div>
          <div className="card">
            <h3 className="font-bold">Phone</h3>
            <p className="mt-1 text-sm text-mute">{site.contact.phone}</p>
          </div>
          <div className="card">
            <h3 className="font-bold">Address</h3>
            <p className="mt-1 text-sm text-mute">{site.contact.address}</p>
          </div>
          <a
            href={site.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="card flex items-center gap-4"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1877f2]">
              <FacebookIcon />
            </span>
            <span>
              <h3 className="font-bold">Facebook</h3>
              <span className="text-sm text-mute">Message us or follow our page →</span>
            </span>
          </a>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Chat on WhatsApp
            </a>
          )}
        </div>
      </section>
    </>
  );
}
