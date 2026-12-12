import Image from "next/image";
import { ViewTransition } from "react";

import type { Project } from "@/data/projects";

type Props = { project: Project; sizes: string; preload?: boolean };

/** A project screenshot that moves between the project list and the project page. */
export function ProjectShot({ project, sizes, preload = false }: Props) {
  const { image, alt } = project.screenshot;
  return (
    <ViewTransition name={`shot-${project.slug}`} share="morph" default="none">
      <div className={`flex aspect-[1.9] items-end overflow-hidden rounded-2xl px-[6%] ${project.backdrop}`}>
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          quality={90}
          preload={preload}
          className="project-shot w-full rounded-t-lg shadow-[0_0_32px_rgb(45_53_67/0.14)]"
          // Crop tall screenshots from the bottom, never from the sides.
          style={{ aspectRatio: Math.max(image.width / image.height, 1.9), objectFit: "cover", objectPosition: "top" }}
        />
      </div>
    </ViewTransition>
  );
}
