"use client";

import Image from "next/image";
import { useRef } from "react";

import type { Project } from "@/data/portfolio";
import { useScrollFrame } from "@/hooks/useScrollFrame";

export function ProjectShot({ project }: { project: Project }) {
  const stage = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    if (!stage.current) return;
    const { top } = stage.current.getBoundingClientRect();
    const arrival = (window.innerHeight - top) / (window.innerHeight * 0.65);
    stage.current.style.setProperty("--arrival", String(Math.min(Math.max(arrival, 0), 1)));
  });

  return (
    <div
      ref={stage}
      className="project-stage overflow-hidden rounded-2xl px-5 pt-8 sm:px-12 sm:pt-12"
      style={{ background: project.color }}
    >
      <Image
        src={project.screenshot}
        alt={project.screenshotAlt}
        sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
        quality={90}
        className="project-shot h-auto w-full rounded-t-lg shadow-[0_-8px_40px_rgb(14_28_54/0.25)]"
      />
    </div>
  );
}
