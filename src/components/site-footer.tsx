import { Lightbulb, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import T from "@/i18n/T";
import { emailHref, moreLinks, navLinks, phoneHref, site } from "@/lib/site";
import { technologies } from "@/lib/technologies";
import { FacebookIcon } from "./social-links";
import { Scene3D } from "./ui/scene-3d";

/** Coloured footer with 3D hover chips (same style as the ASD site). */
export function SiteFooter() {
  const contacts = [
    { icon: <Mail className="h-5 w-5" />, label: site.contact.email, href: emailHref },
    { icon: <Phone className="h-5 w-5" />, label: site.contact.phone, href: phoneHref },
    { icon: <FacebookIcon className="h-5 w-5" />, label: "NextGen FNT Tech on Facebook", href: site.social.facebook, external: true },
    { icon: <MapPin className="h-5 w-5" />, label: site.contact.address },
  ];

  return (
    <footer className="footer-bg tint-orange border-t border-line pt-14 pb-24">
      <div className="page-x relative z-10 grid items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_13rem_1fr]">
        <div>
          <Link href="/" className="focus-ring inline-flex items-center gap-3 rounded-2xl">
            <Image src="/images/logo.png" alt={`${site.name} logo`} width={52} height={52} className="rounded-2xl" />
            <span>
              <span className="block font-[family-name:var(--font-display)] text-2xl font-bold">{site.name}</span>
              <span className="block font-mono text-xs text-muted uppercase tracking-telemetry">{site.tagline}</span>
            </span>
          </Link>
          <span className="title-bar mt-5" aria-hidden />
          <p className="mt-4 max-w-xl text-lg leading-8 text-fg/85">
            <T>{site.vision}</T>
          </p>
          <ul className="mt-5 grid gap-3 text-base">
            {contacts.map((c, i) => (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`focus-ring foot-card c${i % 4}`}
                  >
                    <span className="foot-ico" aria-hidden>
                      {c.icon}
                    </span>
                    <span className="min-w-0 break-all">
                      <T>{c.label}</T>
                    </span>
                  </a>
                ) : (
                  <div className={`foot-card c${i % 4}`}>
                    <span className="foot-ico" aria-hidden>
                      {c.icon}
                    </span>
                    <T>{c.label}</T>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <Scene3D icon={<Lightbulb className="h-10 w-10" strokeWidth={1.6} />} className="mx-auto hidden lg:block" />

        <div className="grid gap-8">
          <nav aria-label="Footer">
            <p className="eyebrow">
              <T>Quick links</T>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {[...navLinks, ...moreLinks].map((l, i) => (
                <li key={l.href}>
                  <Link href={l.href} className={`focus-ring foot-chip c${i % 4}`}>
                    <T>{l.label}</T>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Technologies">
            <p className="eyebrow">
              <T>Technologies</T>
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {technologies.map((t, i) => (
                <li key={t.id}>
                  <Link href={`/technologies#${t.id}`} className={`focus-ring foot-chip c${(i + 1) % 4}`}>
                    <T>{t.short}</T>
                    {t.comingSoon ? (
                      <span className="rounded-full bg-amber-100 px-1.5 text-[0.65rem] font-semibold text-amber-800">
                        <T>Soon</T>
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="page-x relative z-10 mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name} · <T>{site.parent}</T>
        </p>
        <p className="font-mono text-xs uppercase tracking-telemetry">
          <T>{site.tagline}</T>
        </p>
      </div>
    </footer>
  );
}
