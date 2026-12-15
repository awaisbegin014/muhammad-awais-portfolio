import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";

import { DemoClip } from "@/components/DemoClip";
import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";
import { RequestTrack } from "@/components/RequestTrack";
import { socialImage } from "@/data/portfolio";
import { findProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { title: project.name, description: project.summary, url, images: [socialImage] },
    twitter: { title: project.name, description: project.summary, images: [socialImage.url] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const screens = [...(project.demo ? [] : [project.screenshot]), ...(project.moreScreens ?? [])];

  return (
    <PageTransition>
      <article>
        <Link href="/projects" transitionTypes={["nav-back"]} className="link inline-block py-1.5">
          All projects
        </Link>

        <header className="mt-5">
          <h1 className="page-title flex items-center gap-4">
            <ViewTransition name={`icon-${project.slug}`} share="morph" default="none">
              <span className="inline-block shrink-0">
                <PixelIcon name={project.icon} className="size-11 sm:size-14" />
              </span>
            </ViewTransition>
            {project.name}
          </h1>
          <p className="lead mt-4 max-w-[50ch]">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={project.live} target="_blank" rel="noreferrer" className="button">
              Visit the site
            </a>
            <a href={project.github} target="_blank" rel="noreferrer" className="link py-2">
              Source code
            </a>
          </div>
        </header>

        <dl className="mt-8 grid gap-x-10 gap-y-3 border-y-2 border-edge py-5 sm:grid-cols-2">
          <div>
            <dt className="text-soft">Team</dt>
            <dd>{project.team}</dd>
          </div>
          <div>
            <dt className="text-soft">Built with</dt>
            <dd>{project.tech.join(", ")}</dd>
          </div>
        </dl>

        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          <section>
            <h2 className="text-2xl">The problem</h2>
            <p className="mt-3 max-w-[58ch]">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl">What I built</h2>
            <ul className="mt-3 max-w-[58ch] list-disc space-y-2 pl-5 marker:text-accent">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="panel mt-10 p-5 sm:p-6 md:p-8">
          <h2 className="text-2xl">{project.decision.title}</h2>
          <p className="mt-3 max-w-[66ch]">{project.decision.text}</p>
        </section>

        {project.trace && (
          <section className="mt-14">
            <h2 className="section-title">Follow one request</h2>
            <p className="mb-6 mt-2 max-w-[60ch] text-soft">
              One real action, step by step. Open a box to see the code I wrote for it.
            </p>
            <RequestTrack trace={project.trace} />
          </section>
        )}

        <section className="mt-14">
          <h2 className="section-title">{project.demo ? "See it working" : "How it looks"}</h2>
          <div className="mt-5 space-y-6">
            {project.demo && (
              <figure className="panel overflow-hidden">
                <DemoClip {...project.demo} poster={project.screenshot.image.src} />
                <figcaption className="border-t-2 border-edge px-4 py-2.5 text-[0.9375rem] text-soft">
                  {project.demo.label}
                </figcaption>
              </figure>
            )}
            {screens.map((screen) => (
              <figure key={screen.alt} className="panel overflow-hidden">
                <Image
                  src={screen.image}
                  alt={screen.alt}
                  quality={90}
                  sizes="(min-width: 1024px) 930px, 100vw"
                  className="h-auto w-full dark:brightness-90"
                />
                <figcaption className="border-t-2 border-edge px-4 py-2.5 text-[0.9375rem] text-soft">
                  {screen.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <nav aria-label="Next project" className="mt-14 border-t-2 border-edge pt-6">
          <p className="text-soft">Next project</p>
          <Link
            href={`/projects/${next.slug}`}
            transitionTypes={["nav-forward"]}
            className="link inline-block py-1.5 font-display text-2xl"
          >
            {next.name}
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
