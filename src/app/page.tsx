import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FeaturedProject } from "@/components/FeaturedProject";
import { JobLog } from "@/components/JobLog";
import { PageTransition } from "@/components/PageTransition";
import { Pipeline } from "@/components/Pipeline";
import { PixelIcon } from "@/components/PixelIcon";
import { jobs, monthsIn, owner } from "@/data/portfolio";
import { projects, smallerProjects } from "@/data/projects";

import portrait from "../../public/portrait.webp";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageTransition>
      <div className="grid items-center gap-x-12 gap-y-8 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="page-title">Hey, I&apos;m Awais.</h1>
          <p className="lead mt-4 max-w-[46ch] [&_strong]:font-semibold [&_strong]:text-accent">
            I build <strong>intelligent software systems</strong> end to end—from product interfaces and APIs to data,
            deployment and model-driven features. I care about software that works beyond a demo: useful, explainable
            and tested against evidence, with current work extending into computer vision.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/projects" className="button">
              Explore case studies
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="button-quiet">
              Résumé
            </a>
            <Link href="/contact" className="link py-2">
              Get in touch
            </Link>
          </div>
        </div>
        <div className="panel overflow-hidden pt-5 md:w-72">
          <Image src={portrait} alt={owner.name} preload quality={90} sizes="288px" className="mx-auto h-auto w-64 md:w-full" />
        </div>
      </div>
      <div className="mt-10">
        <Pipeline />
      </div>

      <section aria-labelledby="projects-heading" className="mt-14">
        <div className="flex items-center justify-between gap-x-4 sm:justify-start">
          <h2 id="projects-heading" className="section-title">
            Selected projects
          </h2>
          <Link href="/projects" className="button-quiet shrink-0">
            See all {projects.length + smallerProjects.length}
            <span className="sr-only"> projects</span>
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <FeaturedProject key={project.slug} project={project} />
            ))}
        </div>
      </section>

      <section aria-labelledby="decisions-heading" className="mt-14">
        <h2 id="decisions-heading" className="section-title">
          Engineering decisions
        </h2>
        <p className="mt-2 max-w-[60ch] text-soft">
          The tools change from project to project. The important part is choosing where consistency, safety and
          explanation belong.
        </p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <li key={project.slug} className="panel lift relative p-5">
              <PixelIcon name={project.icon} className="size-7" />
              <h3 className="mt-4 text-xl">
                <Link
                  href={`/projects/${project.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="after:absolute after:inset-0 after:rounded-lg hover:text-accent"
                >
                  {project.decision.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.9375rem] text-soft">{project.decision.summary}</p>
              <p className="mt-4 font-mono text-xs text-accent">{project.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="work-heading" className="mt-14">
        <div className="flex items-center justify-between gap-x-4 sm:justify-start">
          <h2 id="work-heading" className="section-title">
            Where I&apos;ve worked
          </h2>
          <Link href="/experience" className="button-quiet shrink-0">
            Full history
          </Link>
        </div>
        <div className="mt-5">
          <JobLog jobs={jobs.map((job) => ({ ...job, months: monthsIn(job) }))} />
        </div>
      </section>
    </PageTransition>
  );
}
