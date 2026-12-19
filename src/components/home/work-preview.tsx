import { ArrowRight } from "lucide-react";
import Link from "next/link";
import T from "@/i18n/T";
import { ArtLayer } from "@/components/project-art";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { projectCategories } from "@/lib/categories";
import { formatDate } from "@/lib/format";

type PostItem = { id: number; slug: string; title: string; excerpt: string; category: string; isSample: boolean; createdAt: Date };

/** Projects (honest: work is just beginning) and the latest news posts. */
export function HomeWork({ posts }: { posts: PostItem[] }) {
  return (
    <Section
      copy={{
        id: "work",
        eyebrow: "Projects & news",
        title: "Our work is just beginning.",
        intro: "Projects across AI, computer vision, robotics, software and the web will be published here as they take shape.",
      }}
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="h-full">
          <div className="panel flex h-full flex-col p-6 sm:p-8">
            <p className="eyebrow">
              <T>Project categories</T>
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {projectCategories.map((c) => (
                <Link
                  key={c}
                  href={`/projects?category=${encodeURIComponent(c)}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line"
                >
                  <span className="absolute inset-0 transition duration-500 group-hover:scale-105">
                    <ArtLayer category={c} title={c} />
                  </span>
                  <span className="absolute inset-x-2 bottom-2 rounded-lg bg-surface/90 px-2 py-1 text-center text-xs font-semibold shadow-soft">
                    <T>{c}</T>
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <p className="max-w-sm text-sm text-muted">
                <T>Cards marked “Placeholder” show where real projects will appear.</T>
              </p>
              <Link href="/projects" className="btn btn-primary focus-ring">
                <T>Discover Our Projects</T> <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="grid content-start gap-4">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">
              <T>Latest updates</T>
            </p>
            <Link href="/news" className="focus-ring rounded-full text-sm font-semibold text-accent-text hover:underline">
              <T>All news</T> →
            </Link>
          </div>
          {posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <Link href={`/news/${p.slug}`} className="panel block p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{p.category}</Badge>
                  {p.isSample ? <Badge tone="warn">Sample</Badge> : null}
                  <span className="ml-auto font-mono text-xs text-muted">{formatDate(p.createdAt)}</span>
                </div>
                <h3 className="mt-3 text-lg leading-snug font-semibold">
                  <T>{p.title}</T>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted">
                  <T>{p.excerpt}</T>
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
