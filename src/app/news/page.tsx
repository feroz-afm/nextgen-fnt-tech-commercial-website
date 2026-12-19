import { ArrowRight, Newspaper } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import T from "@/i18n/T";
import { ArtLayer } from "@/components/project-art";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { listPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Announcements, research updates, new projects, technology insights and upcoming initiatives from NextGen FNT Tech.",
};
export const dynamic = "force-dynamic";

const artFor: Record<string, string> = {
  Announcement: "Solutions",
  "Research Update": "AI",
  "New Project": "Experimental",
  "Technology Insight": "Software",
  "Upcoming Initiative": "Engineering",
};

function Meta({ category, sample, date }: { category: string; sample: boolean; date: Date }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="accent">{category}</Badge>
      {sample ? <Badge tone="warn">Sample</Badge> : null}
      <span className="ml-auto font-mono text-xs text-muted">{formatDate(date)}</span>
    </div>
  );
}

/** News & Updates. Sample posts carry a visible "Sample" label. */
export default async function NewsPage() {
  const posts = await listPosts();
  const [lead, ...rest] = posts;

  return (
    <PageShell
      crumb="News & Updates"
      tint="blue"
      icon={<Newspaper size={34} strokeWidth={1.6} />}
      eyebrow="News & updates"
      title="What's new."
      intro="Announcements, research updates, new projects, technology insights and upcoming initiatives."
    >
      <section className="page-x pb-20">
        {!lead ? (
          <p className="panel no-rim border-dashed p-10 text-center text-muted">
            <T>No updates yet. Check back soon.</T>
          </p>
        ) : (
          <>
            <Reveal>
              <Link href={`/news/${lead.slug}`} className="panel group grid overflow-hidden md:grid-cols-2">
                <div className="relative min-h-60 overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
                  <ArtLayer category={artFor[lead.category] ?? "AI"} title={lead.title} />
                </div>
                <div className="p-7 sm:p-10">
                  <Meta category={lead.category} sample={lead.isSample} date={lead.createdAt} />
                  <h2 className="mt-4 text-2xl leading-snug font-semibold sm:text-3xl">
                    <T>{lead.title}</T>
                  </h2>
                  <p className="mt-3 leading-7 text-muted">
                    <T>{lead.excerpt}</T>
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent-text">
                    <T>Read more</T> <ArrowRight size={16} aria-hidden className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {rest.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 80} className="h-full">
                  <Link href={`/news/${p.slug}`} className="panel block h-full p-6">
                    <Meta category={p.category} sample={p.isSample} date={p.createdAt} />
                    <h3 className="mt-4 text-lg leading-snug font-semibold">
                      <T>{p.title}</T>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      <T>{p.excerpt}</T>
                    </p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </PageShell>
  );
}
