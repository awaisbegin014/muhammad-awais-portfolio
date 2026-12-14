import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@/data/projects";

import { PixelIcon } from "./PixelIcon";

/** A project on the home page, shown running. The whole card opens the project. */
export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="panel lift relative flex flex-col overflow-hidden">
      <p aria-hidden="true" className="truncate border-b-2 border-edge px-4 py-2 font-mono text-[0.8125rem] text-soft sm:px-5">
        {new URL(project.live).host}
      </p>
      <Image
        src={project.screenshot.image}
        alt={project.screenshot.alt}
        quality={90}
        sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/9] w-full border-b-2 border-edge object-cover object-left-top dark:brightness-90"
      />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="flex items-center gap-3 text-xl">
          <ViewTransition name={`icon-${project.slug}`} share="morph" default="none">
            <span className="inline-block shrink-0">
              <PixelIcon name={project.icon} className="size-7" />
            </span>
          </ViewTransition>
          <Link
            href={`/projects/${project.slug}`}
            transitionTypes={["nav-forward"]}
            className="after:absolute after:inset-0 after:rounded-lg hover:text-accent"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2">{project.summary}</p>
        <p className="mt-auto pt-3 text-[0.9375rem] text-soft">{project.tech.slice(0, 3).join(", ")}</p>
      </div>
    </article>
  );
}
