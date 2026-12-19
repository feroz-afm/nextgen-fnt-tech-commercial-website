"use client";

import { ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import T from "@/i18n/T";
import { ArtLayer } from "@/components/project-art";
import { Badge } from "@/components/ui/badge";
import { projectCategories } from "@/lib/categories";

export type ProjectItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string | null;
  videoUrl: string | null;
  isSample: boolean;
};

/** Turns a YouTube watch/share link into an embeddable URL; returns null for other links. */
function youtubeEmbed(url: string | null): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

/** Category filter, project cards and a "View Details" dialog. */
export function ProjectGrid({ projects, initial = "All" }: { projects: ProjectItem[]; initial?: string }) {
  const [filter, setFilter] = useState(projectCategories.includes(initial) ? initial : "All");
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
            className={`focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter === c ? "border-accent bg-accent text-on-accent shadow-glow" : "border-line bg-surface text-muted hover:border-accent hover:text-fg"
            }`}
          >
            <T>{c}</T>
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="panel no-rim mt-10 border-dashed p-10 text-center text-muted">
          <T>No projects in this category yet. They will appear here as work is published.</T>
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p.id} className="panel group flex flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-line">
                <div className="absolute inset-0 transition duration-500 group-hover:scale-105">
                  <ArtLayer category={p.category} title={p.title} image={p.image} />
                </div>
                {p.isSample ? (
                  <span className="absolute top-4 right-4">
                    <Badge tone="warn">Placeholder</Badge>
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[0.7rem] text-accent-text uppercase tracking-telemetry">
                  <T>{p.category}</T>
                </span>
                <h3 className="mt-2 text-lg leading-snug font-semibold">
                  <T>{p.title}</T>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">
                  <T>{p.description}</T>
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  className="focus-ring mt-5 inline-flex items-center gap-2 self-start rounded-full text-sm font-semibold text-accent-text"
                >
                  <T>View Details</T> <ArrowRight size={15} aria-hidden className="transition group-hover:translate-x-1" />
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
        className="m-auto w-[min(44rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-line bg-surface p-0 text-fg shadow-soft backdrop:bg-fg/50 backdrop:backdrop-blur-sm"
      >
        {open ? (
          <div>
            <div className="relative aspect-video">
              {embed ? (
                <iframe src={embed} title={open.title} className="absolute inset-0 h-full w-full" loading="lazy" allowFullScreen />
              ) : (
                <ArtLayer category={open.category} title={open.title} image={open.image} />
              )}
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="focus-ring absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-surface/90 shadow-soft"
              >
                <X size={16} aria-hidden />
              </button>
            </div>
            <div className="p-7">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="accent">{open.category}</Badge>
                {open.isSample ? <Badge tone="warn">Placeholder</Badge> : null}
              </div>
              <h2 className="mt-3 text-2xl font-semibold">
                <T>{open.title}</T>
              </h2>
              <p className="mt-3 leading-7 text-muted">
                <T>{open.description}</T>
              </p>
              {open.videoUrl && !embed ? (
                <a href={open.videoUrl} target="_blank" rel="noopener noreferrer" className="btn focus-ring mt-5">
                  <T>Open project link</T> <ExternalLink size={15} aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
