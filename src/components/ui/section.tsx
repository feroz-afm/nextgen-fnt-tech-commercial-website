import T from "@/i18n/T";
import { Reveal } from "@/components/reveal";

export type SectionCopy = { id?: string; eyebrow: string; title: string; intro?: string };

/** A home-page section: orange kicker line, large heading, intro, then content. */
export function Section({
  copy,
  children,
  className = "",
  center = false,
}: {
  copy: SectionCopy;
  children: React.ReactNode;
  className?: string;
  center?: boolean;
}) {
  const id = copy.id ?? copy.eyebrow.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <section id={copy.id} aria-labelledby={`${id}-title`} className={`border-t border-line py-24 sm:py-32 ${className}`}>
      <div className="page-x">
        <Reveal className={`mb-14 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
          <p className="kicker-line">
            <span aria-hidden className="h-px w-8 bg-accent" />
            <T>{copy.eyebrow}</T>
          </p>
          <h2 id={`${id}-title`} className="mt-5 text-4xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-6xl">
            <T>{copy.title}</T>
          </h2>
          {copy.intro ? (
            <p className="mt-6 text-lg leading-8 text-muted">
              <T>{copy.intro}</T>
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** A titled block inside an inner page. */
export function Block({
  title,
  intro,
  children,
  muted,
  id,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
  muted?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 border-t border-line py-16 sm:py-24 ${muted ? "block-muted" : ""}`}>
      <div className="page-x">
        <Reveal className="mb-10 max-w-3xl">
          <span aria-hidden className="title-bar mb-5" />
          <h2 className="text-3xl leading-tight font-semibold tracking-[-0.02em] sm:text-4xl">
            <T>{title}</T>
          </h2>
          {intro ? (
            <p className="mt-4 text-lg leading-8 text-muted">
              <T>{intro}</T>
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
