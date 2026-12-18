"use client";

import { useEffect, useRef, useState } from "react";
import { ArtLayer } from "@/components/card-slider/project-art";

export type ProjectItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string | null;
  videoUrl: string | null;
  isSample: boolean;
};

export const projectCategories = ["AI & ML", "Computer Vision", "Robotics", "Software", "Web Development", "Experimental"];

/** Turns a YouTube watch/share link into an embeddable URL; returns null for other links. */
function youtubeEmbed(url: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

function SampleBadge() {
  return (
    <span className="rounded-full border border-org/50 bg-[#080b12]/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-org backdrop-blur">
      Placeholder
    </span>
  );
}

/** Category filter, project cards and a "View Details" dialog. */
export function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<ProjectItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const embed = open ? youtubeEmbed(open.videoUrl) : null;

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {["All", ...projectCategories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition ${
              filter === c ? "border-pink/60 bg-pink/15 text-white shadow-[0_0_20px_rgb(0_200_255/0.25)]" : "border-white/10 text-mute hover:border-white/30 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-white/15 p-10 text-center text-mute">
          No projects in this category yet. They will appear here as work is published.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101827]/70 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-pink/40 hover:shadow-[0_20px_60px_-20px_rgb(0_200_255/0.35)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition duration-500 group-hover:scale-105">
                  <ArtLayer category={p.category} title={p.title} image={p.image} />
                </div>
                {p.isSample && (
                  <span className="absolute top-4 right-4">
                    <SampleBadge />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-pink">{p.category}</span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-mute">{p.description}</p>
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-white transition group-hover:text-pink"
                >
                  View Details <span className="transition group-hover:translate-x-1">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        className="m-auto w-[min(44rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-white/10 bg-[#101827] p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div>
            <div className="relative aspect-video">
              {embed ? (
                <iframe src={embed} title={open.title} className="absolute inset-0 h-full w-full" loading="lazy" allowFullScreen />
              ) : (
                <ArtLayer category={open.category} title={open.title} image={open.image} />
              )}
            </div>
            <div className="p-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-pink">{open.category}</span>
                {open.isSample && <SampleBadge />}
              </div>
              <h2 className="mt-3 text-2xl font-bold">{open.title}</h2>
              <p className="mt-3 leading-relaxed text-mute">{open.description}</p>
              {open.videoUrl && !embed && (
                <a href={open.videoUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-pink">
                  Open project link →
                </a>
              )}
              <button type="button" onClick={() => setOpen(null)} className="btn btn-ghost mt-6">
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
