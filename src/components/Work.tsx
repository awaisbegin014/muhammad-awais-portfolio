import { otherProject, projects, type Project } from "@/data/portfolio";

import { ProjectShot } from "./ProjectShot";
import { RequestTrace } from "./RequestTrace";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-name`}>
      <div className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <h3 id={`${project.slug}-name`} className="text-4xl font-bold tracking-tight">
            {project.name}
          </h3>
          <p className="mt-4 text-xl leading-relaxed">{project.summary}</p>
          <p className="mt-4 text-ink-muted">{project.role}</p>
          <p className="mt-2 text-ink-muted">Built with {project.tech.join(", ")}.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="button bg-ink text-white hover:bg-accent"
              >
                Visit<span className="sr-only"> the {project.name}</span> site
              </a>
            )}
            <a href={project.github} target="_blank" rel="noreferrer" className="link">
              Source code<span className="sr-only"> for {project.name}</span>
            </a>
          </div>
        </div>
        <ProjectShot project={project} />
      </div>
      <div className="mt-8 lg:mt-12">
        <RequestTrace trace={project.trace} />
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="page py-24 md:py-32">
      <h2 id="work-heading" className="section-heading">
        Work
      </h2>
      <p className="mt-5 max-w-[52ch] text-xl text-ink-muted">
        Scroll to follow one real action through each project. Every step links to the lines of code that do the work.
      </p>
      <div className="mt-16 space-y-32 md:mt-20 md:space-y-44">
        {projects.map((project) => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-32 flex flex-wrap items-center justify-between gap-x-12 gap-y-5 rounded-2xl bg-surface p-7 md:p-10">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{otherProject.name}</h3>
          <p className="mt-2 max-w-[62ch] text-ink-muted">{otherProject.summary}</p>
        </div>
        <a href={otherProject.github} target="_blank" rel="noreferrer" className="link">
          Source code<span className="sr-only"> for {otherProject.name}</span>
        </a>
      </div>
    </section>
  );
}
