import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@/data/projects";

import { PixelIcon } from "./PixelIcon";

/** A finished package. The whole card opens the project. */
export function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <article className="panel lift relative grid grid-cols-[auto_1fr_auto] items-center gap-x-3.5 p-4 sm:grid-rows-[auto_auto_auto_1fr] sm:p-5">
      <ViewTransition name={`icon-${project.slug}`} share="morph" default="none">
        <span className="inline-block">
          <PixelIcon name={project.icon} className="size-9 sm:size-10" />
        </span>
      </ViewTransition>
      <h3 className="text-xl sm:col-span-full sm:row-start-2 sm:mt-4">
        <Link
          href={`/projects/${project.slug}`}
          transitionTypes={["nav-forward"]}
          className="after:absolute after:inset-0 after:rounded-lg hover:text-accent"
        >
          {project.name}
        </Link>
      </h3>
      <span className="font-mono text-sm text-soft sm:col-start-3 sm:row-start-1 sm:self-start">
        #{String(number).padStart(3, "0")}
      </span>
      <p className="col-span-full mt-2.5 sm:mt-1.5">{project.summary}</p>
      <p className="col-span-full self-end pt-2 sm:pt-3 text-[0.9375rem] text-soft">{project.tech.slice(0, 3).join(", ")}</p>
    </article>
  );
}
