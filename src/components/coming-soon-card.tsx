import { ArrowRight } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import type { Technology } from "@/lib/technologies";
import { TechIcon } from "./tech-icon";
import { Badge } from "./ui/badge";

/** Wide card for an area that is not available yet (3D printing). Sits under the four active technology cards. */
export function ComingSoonCard({ tech, href }: { tech: Technology; href?: string }) {
  return (
    <article className="panel no-rim flex flex-col gap-5 border-dashed p-6 sm:flex-row sm:items-center">
      <TechIcon id={tech.id} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-semibold">
            <T>{tech.title}</T>
          </h3>
          <Badge tone="warn">Coming soon</Badge>
        </div>
        <p className="mt-2 leading-7 text-muted">
          <T>{tech.description}</T>
        </p>
      </div>
      <Link
        href={href ?? `/technologies#${tech.id}`}
        className="focus-ring inline-flex shrink-0 items-center gap-2 self-start rounded-full text-sm font-semibold text-accent-text sm:self-center"
      >
        <T>Learn More</T> <ArrowRight size={15} aria-hidden />
      </Link>
    </article>
  );
}
