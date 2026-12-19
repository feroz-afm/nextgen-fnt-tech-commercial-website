import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import { Reveal } from "./reveal";
import { Scene3D } from "./ui/scene-3d";

export type Tint = "orange" | "blue" | "teal" | "violet";

/** Frame for every inner page: tinted title band with breadcrumb and 3D cube, the body, then a contact prompt. */
export function PageShell({
  eyebrow,
  title,
  intro,
  crumb,
  tint = "orange",
  icon,
  extra,
  children,
  cta = true,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  crumb: string;
  tint?: Tint;
  icon?: React.ReactNode;
  extra?: React.ReactNode;
  children: React.ReactNode;
  cta?: boolean;
}) {
  return (
    <>
      <div className={`hero-band tint-${tint} relative overflow-hidden`}>
        <div className="page-x relative grid items-center gap-10 pt-36 pb-16 sm:pt-44 lg:grid-cols-[1fr_17rem]">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted uppercase tracking-telemetry">
              <Link href="/" className="focus-ring inline-flex items-center gap-1.5 hover:text-fg">
                <ArrowLeft size={13} aria-hidden /> <T>Home</T>
              </Link>
              <span aria-hidden>/</span>
              <span aria-current="page" className="text-fg">
                <T>{crumb}</T>
              </span>
            </nav>
            <div className="rise mt-8 max-w-4xl">
              <p className="eyebrow-chip font-mono text-[0.8rem] font-medium uppercase tracking-telemetry">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                <T>{eyebrow}</T>
              </p>
              <h1 className="mt-5 text-4xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-6xl">
                <T>{title}</T>
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
                <T>{intro}</T>
              </p>
              {extra ? <div className="mt-6 flex flex-wrap items-center gap-3">{extra}</div> : null}
            </div>
          </div>
          <div className="hidden justify-self-center lg:block">
            <Scene3D icon={icon ?? <Sparkles size={34} strokeWidth={1.6} />} />
          </div>
        </div>
      </div>

      {children}

      {cta ? (
        <section aria-label="Get in touch" className="border-t border-line py-20">
          <div className="page-x flex flex-wrap items-center justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight sm:text-3xl">
                <T>Have an idea, a question or a project in mind?</T>
              </p>
              <p className="mt-2 text-muted">
                <T>Tell us what you are thinking. We read every message.</T>
              </p>
            </Reveal>
            <Link href="/contact" className="btn btn-primary focus-ring">
              <T>Start a conversation</T> <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
