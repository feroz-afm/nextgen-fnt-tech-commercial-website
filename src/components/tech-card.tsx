import { ArrowRight } from "lucide-react";
import Link from "next/link";
import T, { N } from "@/i18n/T";
import type { Technology } from "@/lib/technologies";
import { TechIcon } from "./tech-icon";
import { Badge } from "./ui/badge";

/** Technology card: gradient icon, number, title, description and "Learn More". Tilts and lights up on hover. */
export function TechCard({ tech, index, href }: { tech: Technology; index: number; href?: string }) {
  return (
    <article className="panel group flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <TechIcon id={tech.id} />
        <span className="font-mono text-xs text-muted">
          <N>{String(index + 1).padStart(2, "0")}</N>
        </span>
      </div>
      <h3 className="mt-6 text-xl leading-snug font-semibold">
        <T>{tech.title}</T>
      </h3>
      {tech.comingSoon ? (
        <div className="mt-2">
          <Badge tone="warn">Coming soon</Badge>
        </div>
      ) : null}
      <p className="mt-3 flex-1 leading-7 text-muted">
        <T>{tech.description}</T>
      </p>
      <Link
        href={href ?? `/technologies#${tech.id}`}
        className="focus-ring mt-6 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-accent-text"
      >
        <T>Learn More</T>
        <ArrowRight size={15} aria-hidden className="transition group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
