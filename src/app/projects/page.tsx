import type { Metadata } from "next";

import { PageTransition } from "@/components/PageTransition";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, smallerProjects } from "@/data/projects";

const description = "Products and tools built by Muhammad Awais, with a look at how each one works.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "Projects", description, url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="page py-12 md:py-16">
        <h1 className="page-title">Projects</h1>
        <p className="mt-4 max-w-[52ch] text-xl text-ink-soft">
          Open a project to see the problem, what I built, and one real action followed through the code.
        </p>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} preload={index === 0} />
          ))}
        </div>
      </div>

      <section aria-labelledby="more-heading" className="bg-paper py-16">
        <div className="page">
          <h2 id="more-heading" className="section-title">
            Smaller team projects
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {smallerProjects.map((project) => (
              <li key={project.name} className="flex flex-col rounded-2xl bg-white p-6">
                <h3 className="text-xl font-bold">{project.name}</h3>
                <p className="mt-2">{project.summary}</p>
                <p className="mb-4 mt-3 text-ink-muted">
                  {project.team}. {project.tech.join(", ")}.
                </p>
                <p className="mt-auto flex flex-wrap gap-x-5">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="link">
                      Visit<span className="sr-only"> {project.name}</span>
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" className="link">
                    Source code<span className="sr-only"> for {project.name}</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
