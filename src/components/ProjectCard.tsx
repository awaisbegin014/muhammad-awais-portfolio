import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@/data/projects";

import { PixelIcon } from "./PixelIcon";

/** A finished package. The whole card opens the project. */
export function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <article className="panel lift relative flex flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <ViewTransition name={`icon-${project.slug}`} share="morph" default="none">
          <span className="inline-block">
            <PixelIcon name={project.icon} className="size-10" />
          </span>
        </ViewTransition>
        <span className="font-mono text-sm text-soft">#{String(number).padStart(3, "0")}</span>
      </div>
      <h3 className="mt-4 text-xl">
        <Link
          href={`/projects/${project.slug}`}
          transitionTypes={["nav-forward"]}
          className="after:absolute after:inset-0 after:rounded-lg hover:text-accent"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-1.5">{project.summary}</p>
      <p className="mt-auto pt-3 text-[0.9375rem] text-soft">{project.tech.slice(0, 3).join(", ")}</p>
    </article>
  );
}
