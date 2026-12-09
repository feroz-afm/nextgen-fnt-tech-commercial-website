import type { Metadata } from "next";
import Link from "next/link";
import { CardSlider } from "@/components/card-slider/card-slider";
import { PageHero } from "@/components/page-hero";
import { listProjects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };
export const dynamic = "force-dynamic";

/** Turns a YouTube watch/share link into an embeddable URL; returns null for other links. */
function youtubeEmbed(url: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

export default async function ProjectsPage() {
  const projects = await listProjects();

  return (
    <>
      <CardSlider
        kicker="Projects"
        items={projects.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          description: p.description,
          image: p.image,
          href: p.videoUrl,
        }))}
      />
      <PageHero
        kicker="All projects"
        title={<>Demos &amp; <span className="text-gradient">prototypes</span></>}
        lead="Selected demos from our robotics, AI and computer vision work."
      />
      <section className="container-x grid gap-6 py-8 sm:grid-cols-2">
        {projects.map((p) => {
          const embed = youtubeEmbed(p.videoUrl);
          return (
            <article key={p.id} className="card">
              <div className="mb-5 aspect-video overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#11122e]/70 backdrop-blur-md">
                {embed ? (
                  <iframe src={embed} title={p.title} className="h-full w-full" loading="lazy" allowFullScreen />
                ) : p.image ? (
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center text-sm text-mute">Demo video</div>
                )}
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-mute">{p.category}</span>
              <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-mute">{p.description}</p>
              {p.videoUrl && !embed && (
                <a href={p.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-pink">
                  Watch video →
                </a>
              )}
            </article>
          );
        })}
        <article className="card">
          <div className="mb-5 aspect-video overflow-hidden rounded-xl border border-white/10">
            <iframe src="/commercial.html" title="NextGen FNT Tech commercial" className="h-full w-full" loading="lazy" />
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-mute">Commercial</span>
          <h3 className="mt-3 text-lg font-bold">Ideas Into Innovation</h3>
          <p className="mt-2 text-sm text-mute">Our 60-second company commercial.</p>
          <Link href="/commercial.html" className="mt-3 inline-block text-sm text-pink">Open full screen →</Link>
        </article>
      </section>
    </>
  );
}
