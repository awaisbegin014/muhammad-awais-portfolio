import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@/data/projects";

import { PixelIcon } from "./PixelIcon";

/** A finished package. The whole card opens the project. */
export function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <article className="panel lift relative flex h-full flex-col overflow-hidden">
      <Image
        src={project.screenshot.image}
        alt={project.screenshot.alt}
        quality={90}
        sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/9] w-full border-b-2 border-edge object-cover object-left-top dark:brightness-90"
      />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <ViewTransition name={`icon-${project.slug}`} share="morph" default="none">
            <span className="inline-block">
              <PixelIcon name={project.icon} className="size-9 sm:size-10" />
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
        <p className="mt-3 border-l-2 border-accent pl-3 text-[0.9375rem] text-soft">{project.decision.summary}</p>
        <p className="mt-auto pt-4 text-[0.9375rem] text-soft">
          {project.team}. {project.tech.slice(0, 3).join(", ")}.
        </p>
      </div>
    </article>
  );
}
