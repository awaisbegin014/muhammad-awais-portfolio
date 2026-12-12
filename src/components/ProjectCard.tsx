import Link from "next/link";

import type { Project } from "@/data/projects";

import { ProjectShot } from "./ProjectShot";

type Props = { project: Project; wide?: boolean; preload?: boolean };

export function ProjectCard({ project, wide = false, preload = false }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      transitionTypes={["nav-forward"]}
      className={`group block rounded-2xl ${wide ? "grid items-center gap-x-12 gap-y-5 md:grid-cols-[3fr_2fr]" : ""}`}
    >
      <ProjectShot
        project={project}
        preload={preload}
        sizes={wide ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 540px, 100vw"}
      />
      <div className={wide ? "" : "mt-5"}>
        <h3 className="text-2xl font-bold tracking-tight">{project.name}</h3>
        <p className="mt-1.5 text-lg">{project.summary}</p>
        <p className="mt-1.5 text-ink-muted">{project.tech.slice(0, 3).join(", ")}</p>
        <p className="mt-3">
          <span className="link">See how it works</span>
        </p>
      </div>
    </Link>
  );
}
