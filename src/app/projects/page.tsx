import { FolderKanban, Info } from "lucide-react";
import type { Metadata } from "next";
import T from "@/i18n/T";
import { FeaturedProject } from "@/components/featured-project";
import { PageShell } from "@/components/page-shell";
import { listProjects } from "@/lib/data";
import { ProjectGrid } from "./project-grid";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description: "Projects by NextGen FNT Tech across AI & ML, robotics, software and web development.",
};
export const dynamic = "force-dynamic";

/** Projects & Portfolio with a category filter. Placeholders are labelled until real projects are added. */
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const [{ category }, projects] = await Promise.all([searchParams, listProjects()]);
  const hasSamples = projects.some((p) => p.isSample);

  return (
    <PageShell
      crumb="Projects"
      tint="teal"
      icon={<FolderKanban size={34} strokeWidth={1.6} />}
      eyebrow="Projects & portfolio"
      title="From idea to prototype."
      intro="Our projects across AI & ML, robotics, software and the web. Filter by category and open any card for details."
    >
      <section id="victory-day" className="page-x scroll-mt-28 pb-20">
        <FeaturedProject onProjectsPage />
      </section>
      <section className="page-x border-t border-line pt-16 pb-20">
        {hasSamples ? (
          <p className="mb-8 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900">
            <Info size={18} aria-hidden className="mt-0.5 shrink-0" />
            <span>
              <T>Cards marked “Placeholder” show where real projects will appear. They are not completed projects.</T>
            </span>
          </p>
        ) : null}
        <ProjectGrid
          initial={category}
          projects={projects.map((p) => ({
            id: p.id,
            title: p.title,
            category: p.category,
            description: p.description,
            image: p.image,
            videoUrl: p.videoUrl,
            isSample: p.isSample,
          }))}
        />
      </section>
    </PageShell>
  );
}
