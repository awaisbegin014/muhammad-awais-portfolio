import Image from "next/image";

import { otherProject, projects, type Project } from "@/data/portfolio";

import { RequestTrace } from "./RequestTrace";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-name`}>
      <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <h3 id={`${project.slug}-name`} className="text-3xl font-semibold tracking-tight">
            {project.name}
          </h3>
          <p className="mt-3 text-lg">{project.summary}</p>
          <p className="mt-3 text-ink-muted">{project.role}</p>
          <p className="mt-3 text-ink-muted">Built with {project.tech.join(", ")}.</p>
          <div className="mt-4 flex flex-wrap gap-x-6">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="link py-2">
                Visit<span className="sr-only"> the {project.name}</span> site
              </a>
            )}
            <a href={project.github} target="_blank" rel="noreferrer" className="link py-2">
              Source code<span className="sr-only"> for {project.name}</span>
            </a>
          </div>
        </div>
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt}
          sizes="(min-width: 1024px) 660px, 100vw"
          quality={90}
          className="h-auto w-full rounded-lg ring-1 ring-line"
        />
      </div>
      <div className="mt-10">
        <RequestTrace trace={project.trace} projectName={project.name} />
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="page pb-24">
      <h2 id="work-heading" className="section-heading">
        Work
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">
        Each project follows one real action from the first click through the code behind it. Every step links to the
        lines that do the work.
      </p>
      <div className="mt-14 space-y-28">
        {projects.map((project) => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-24 rounded-lg bg-surface p-6 md:p-8">
        <h3 className="text-xl font-semibold">{otherProject.name}</h3>
        <p className="mt-2 max-w-[70ch] text-ink-muted">{otherProject.summary}</p>
        <a href={otherProject.github} target="_blank" rel="noreferrer" className="link mt-2 inline-block py-2">
          Source code<span className="sr-only"> for {otherProject.name}</span>
        </a>
      </div>
    </section>
  );
}
