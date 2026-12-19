import { ArrowLeft, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import T from "@/i18n/T";
import { Badge } from "@/components/ui/badge";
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
    <article className="hero-band tint-blue relative">
      <div className="page-x relative max-w-3xl pt-36 pb-24 sm:pt-44">
        <Link href="/news" className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-muted uppercase tracking-telemetry hover:text-fg">
          <ArrowLeft size={13} aria-hidden /> <T>All news</T>
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Badge tone="accent">{post.category}</Badge>
          {post.isSample ? <Badge tone="warn">Sample</Badge> : null}
          <span className="font-mono text-xs text-muted">{formatDate(post.createdAt)}</span>
        </div>
        {post.isSample ? (
          <p className="mt-5 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <Info size={18} aria-hidden className="mt-0.5 shrink-0" />
            <T>Sample post: this shows the layout of a future update and is not a real announcement.</T>
          </p>
        ) : null}
        <h1 className="mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          <T>{post.title}</T>
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          <T>{post.excerpt}</T>
        </p>
        <div className="panel no-rim mt-10 grid gap-5 p-7 text-[1.05rem] leading-8 sm:p-10" data-tilt="0">
          {post.body.split(/\n{2,}/).map((para, i) => (
            <p key={i}>
              <T>{para}</T>
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
