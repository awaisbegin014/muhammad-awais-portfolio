"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

import { otherProject, projects } from "@/data/portfolio";
import { useWaiting } from "@/hooks/useWaiting";

import { RequestTrack } from "./RequestTrack";

export function Work() {
  const [selected, setSelected] = useState(0);
  // Changing the key restarts the entrance animations.
  const [run, setRun] = useState(0);
  const showcase = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const waiting = useWaiting(showcase, 0.25);

  function show(index: number) {
    setSelected(index);
    setRun((value) => value + 1);
  }

  function moveWithArrows(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + projects.length) % projects.length;
    show(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="work" aria-labelledby="work-heading" className="page py-14 md:py-16">
      <h2 id="work-heading" className="section-heading">
        Work
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">
        Pick a project to follow one real action through it. Every step links to the code that does the work.
      </p>

      <div ref={showcase} data-waiting={waiting} className="mt-8">
        <div
          role="tablist"
          aria-label="Projects"
          onKeyDown={moveWithArrows}
          className="grid grid-cols-3 gap-1.5 rounded-2xl bg-sky p-1.5"
        >
          {projects.map((project, index) => (
            <button
              key={project.slug}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${project.slug}-tab`}
              aria-selected={selected === index}
              aria-controls={`${project.slug}-panel`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => show(index)}
              className={`rounded-xl px-2 py-3 text-[0.9375rem] font-bold leading-tight transition-[background-color,color,box-shadow] duration-300 sm:text-xl ${
                selected === index
                  ? "bg-white text-ink shadow-[0_4px_16px_rgb(43_102_246/0.16)]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>

        {projects.map((project, index) => (
          <div
            key={project.slug}
            role="tabpanel"
            id={`${project.slug}-panel`}
            aria-labelledby={`${project.slug}-tab`}
            hidden={selected !== index}
          >
            <div key={run} className="pt-8">
              <div className="grid items-center gap-7 lg:grid-cols-[2fr_3fr] lg:gap-12">
                <div>
                  <h3 className="rise text-3xl font-bold tracking-tight">{project.name}</h3>
                  <p className="rise mt-3 text-lg">{project.summary}</p>
                  <p className="mt-3 text-ink-muted">{project.role}</p>
                  <p className="mt-1 text-ink-muted">Built with {project.tech.join(", ")}.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="button bg-ink text-white hover:bg-interface"
                      >
                        Visit<span className="sr-only"> the {project.name}</span> site
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noreferrer" className="link">
                      Source code<span className="sr-only"> for {project.name}</span>
                    </a>
                  </div>
                </div>
                <div
                  className="flex items-end overflow-hidden rounded-2xl px-5 pt-6 [perspective:1200px] sm:px-10 sm:pt-9 lg:h-[21.5rem]"
                  style={{ background: project.color }}
                >
                  <Image
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    quality={90}
                    // Crop tall screenshots from the bottom, never from the sides.
                    style={{ aspectRatio: Math.max(project.screenshot.width / project.screenshot.height, 2) }}
                    className="shot w-full rounded-t-lg object-cover object-top shadow-[0_0_40px_rgb(26_34_51/0.2)]"
                  />
                </div>
              </div>
              <div className="mb-4 mt-9 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-xl font-bold">{project.trace.action}</p>
                <button type="button" onClick={() => setRun((value) => value + 1)} className="link">
                  Replay
                </button>
              </div>
              <RequestTrack trace={project.trace} />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-[85ch] text-ink-muted">
        I also built an{" "}
        <a href={otherProject.github} target="_blank" rel="noreferrer" className="link text-ink">
          {otherProject.name}
        </a>{" "}
        {otherProject.summary}
      </p>
    </section>
  );
}
