import type { Metadata } from "next";

import { PageHeading } from "@/components/PageHeading";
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
      <PageHeading icon="package" title="Projects">
        Everything here has been built and shipped. Open one to see the problem, my part in it, and a real request
        followed through the code.
      </PageHeading>
      <div className="mt-9 grid gap-4 sm:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} number={index + 1} />
        ))}
      </div>

      <section aria-labelledby="more-heading" className="mt-14">
        <h2 id="more-heading" className="section-title">
          Smaller team projects
        </h2>
        <ul className="mt-5 divide-y-2 divide-edge border-y-2 border-edge">
          {smallerProjects.map((project) => (
            <li key={project.name} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[1fr_auto]">
              <div className="max-w-[60ch]">
                <h3 className="text-xl">{project.name}</h3>
                <p className="mt-1">{project.summary}</p>
                <p className="mt-1 text-[0.9375rem] text-soft">
                  {project.team}. {project.tech.join(", ")}.
                </p>
              </div>
              <p className="flex gap-x-6 self-center [&>a]:py-2">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="link">
                    Visit<span className="sr-only"> {project.name}</span>
                  </a>
                )}
                <a href={project.github} target="_blank" rel="noreferrer" className="link">
                  Source<span className="sr-only"> for {project.name}</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </PageTransition>
  );
}
