import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { listPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await listPosts();
  return (
    <>
      <PageHero
        kicker="Blog"
        title={<>News &amp; <span className="text-gradient">updates</span></>}
        lead="What we are building, learning and launching."
      />
      <section className="container-x grid max-w-3xl gap-5 py-8">
        {posts.length === 0 && <p className="text-center text-mute">No posts yet.</p>}
        {posts.map((p) => (
          <Link key={p.id} href={`/blog/${p.slug}`} className="card block">
            <span className="text-xs text-mute">{formatDate(p.createdAt)}</span>
            <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
            <p className="mt-2 text-mute">{p.excerpt}</p>
            <span className="mt-4 inline-block text-sm text-pink">Read more →</span>
          </Link>
        ))}
      </section>
    </>
  );
}
