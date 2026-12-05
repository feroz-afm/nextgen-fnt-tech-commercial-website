import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Post not found" };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="container-x max-w-3xl py-16">
      <Link href="/blog" className="text-sm text-mute hover:text-white">← All posts</Link>
      <p className="mt-8 text-sm text-mute">{formatDate(post.createdAt)}</p>
      <h1 className="mt-2 text-4xl font-extrabold leading-tight">{post.title}</h1>
      <p className="mt-4 text-lg text-mute">{post.excerpt}</p>
      <div className="mt-10 grid gap-5 border-t border-white/10 pt-10 leading-relaxed text-white/90">
        {post.body.split(/\n{2,}/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
