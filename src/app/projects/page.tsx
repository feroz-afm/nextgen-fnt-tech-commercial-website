import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { listProjects } from "@/lib/data";
import { ProjectGrid } from "./project-grid";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description: "Projects by NextGen FNT Tech across AI & ML, computer vision, robotics, software, web development and experimental work.",
};
export const dynamic = "force-dynamic";

/** Projects & Portfolio with a category filter. Placeholders are labelled until real projects are added. */
export default async function ProjectsPage() {
  const projects = await listProjects();
  const hasSamples = projects.some((p) => p.isSample);

  return (
    <>
      <PageHero
        kicker="Projects & portfolio"
        title={<>From idea to <span className="text-gradient">prototype.</span></>}
        lead="Our projects across AI, computer vision, robotics, software and the web. Filter by category and open any card for details."
      />
      <section className="container-x pb-16">
        {hasSamples && (
          <p className="mb-8 rounded-2xl border border-org/30 bg-org/5 px-5 py-4 text-sm text-mute">
            <strong className="text-org">Note:</strong> cards marked “Placeholder” show where real projects will appear. They are not
            completed projects.
          </p>
        )}
        <ProjectGrid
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
      <section className="container-x py-16 text-center">
        <h2 className="text-3xl font-bold">Have a project idea?</h2>
        <Link href="/contact" className="btn btn-primary mt-6">Let&apos;s talk</Link>
      </section>
    </>
  );
}
