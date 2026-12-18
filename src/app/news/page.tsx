import type { Metadata } from "next";
import Link from "next/link";
import { ArtLayer } from "@/components/card-slider/project-art";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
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

/** News & Updates. Sample posts carry a visible "Sample" label. */
export default async function NewsPage() {
  const posts = await listPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        kicker="News & updates"
        title={<>What&apos;s <span className="text-gradient">new.</span></>}
        lead="Announcements, research updates, new projects, technology insights and upcoming initiatives."
      />
      <section className="container-x pb-16">
        {!lead ? (
          <p className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-mute">No updates yet. Check back soon.</p>
        ) : (
          <>
            <Reveal>
              <Link
                href={`/news/${lead.slug}`}
                className="group grid overflow-hidden rounded-[28px] border border-white/10 bg-[#101827]/70 backdrop-blur-md transition hover:border-pink/40 md:grid-cols-2"
              >
                <div className="relative min-h-60">
                  <ArtLayer category={artFor[lead.category] ?? "AI"} title={lead.title} />
                </div>
                <div className="p-8 sm:p-10">
                  <PostMeta category={lead.category} sample={lead.isSample} date={lead.createdAt} />
                  <h2 className="mt-4 text-2xl font-bold sm:text-3xl">{lead.title}</h2>
                  <p className="mt-3 leading-relaxed text-mute">{lead.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold group-hover:text-pink">Read more →</span>
                </div>
              </Link>
            </Reveal>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {rest.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 80} className="h-full">
                  <Link href={`/news/${p.slug}`} className="card group block h-full">
                    <PostMeta category={p.category} sample={p.isSample} date={p.createdAt} />
                    <h3 className="mt-4 text-lg font-semibold group-hover:text-pink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{p.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}

function PostMeta({ category, sample, date }: { category: string; sample: boolean; date: Date }) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
      <span className="text-pink">{category}</span>
      <span className="text-white/25">·</span>
      <span className="text-mute">{formatDate(date)}</span>
      {sample && <span className="rounded-full border border-org/50 px-2 text-org">Sample</span>}
    </div>
  );
}
