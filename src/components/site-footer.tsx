import Image from "next/image";
import Link from "next/link";
import { FacebookIcon } from "@/components/social-links";
import { emailHref, moreLinks, navLinks, phoneHref, site } from "@/lib/site";
import { technologies } from "@/lib/technologies";

/** Site footer: brand, quick navigation, technology links and official contacts. */
export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#05070d]/80 text-sm text-mute backdrop-blur">
      <div className="bg-brand absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.4fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt={`${site.name} logo`} width={52} height={52} className="rounded-2xl" />
            <span>
              <strong className="block font-[family-name:var(--font-display)] text-lg text-white">{site.name}</strong>
              <span className="text-pink">{site.tagline}</span>
            </span>
          </Link>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em]">{site.parent}</p>
          <p className="mt-4 max-w-xs leading-relaxed">{site.vision}</p>
        </div>

        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white">Navigate</h4>
          <ul className="grid gap-2.5">
            {[...navLinks, ...moreLinks].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white">Technologies</h4>
          <ul className="grid gap-2.5">
            {technologies.map((t) => (
              <li key={t.id}>
                <Link href={`/technologies#${t.id}`} className="transition hover:text-white">
                  {t.title}
                  {t.comingSoon && <span className="ml-2 font-mono text-[10px] uppercase text-org">Soon</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white">Contact</h4>
          <ul className="grid gap-3">
            <li>
              <span className="block font-mono text-[11px] uppercase tracking-widest">Email</span>
              <a href={emailHref} className="text-white transition hover:text-pink">{site.contact.email}</a>
            </li>
            <li>
              <span className="block font-mono text-[11px] uppercase tracking-widest">Phone</span>
              <a href={phoneHref} className="text-white transition hover:text-pink">{site.contact.phone}</a>
            </li>
            <li>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white transition hover:border-[#1877f2] hover:bg-[#1877f2]"
              >
                <FacebookIcon className="h-4 w-4" /> Facebook page
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="font-mono uppercase tracking-[0.16em]">{site.tagline} · {site.parent}</span>
      </div>
    </footer>
  );
}
