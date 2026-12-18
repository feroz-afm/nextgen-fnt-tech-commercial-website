import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post
    ? { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } }
    : { title: "Update not found" };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="container-x max-w-3xl py-20">
      <Link href="/news" className="font-mono text-xs text-mute hover:text-white">← All updates</Link>
      <div className="mt-10 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="text-pink">{post.category}</span>
        <span className="text-white/25">·</span>
        <span className="text-mute">{formatDate(post.createdAt)}</span>
      </div>
      {post.isSample && (
        <p className="mt-5 rounded-xl border border-org/30 bg-org/5 px-4 py-3 text-sm text-mute">
          <strong className="text-org">Sample post:</strong> this shows the layout of a future update and is not a real announcement.
        </p>
      )}
      <h1 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-lg text-mute">{post.excerpt}</p>
      <div className="mt-10 grid gap-5 border-t border-white/10 pt-10 leading-relaxed text-white/90">
        {post.body.split(/\n{2,}/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
