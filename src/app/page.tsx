import type { Metadata } from "next";
import Link from "next/link";

import { PageTransition } from "@/components/PageTransition";
import { Pipeline } from "@/components/Pipeline";
import { ProjectCard } from "@/components/ProjectCard";
import { jobs } from "@/data/portfolio";
import { projects } from "@/data/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageTransition>
      <h1 className="page-title">Hey, I&apos;m Awais.</h1>
      <p className="lead mt-3 max-w-[44ch]">
        I&apos;m a full-stack developer. I take products from the first line of code to something people use.
      </p>
      <div className="mt-7">
        <Pipeline />
      </div>

      <section aria-labelledby="projects-heading" className="mt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 id="projects-heading" className="section-title">
            Latest builds
          </h2>
          <Link href="/projects" className="button-quiet">
            All projects
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} number={index + 1} />
          ))}
        </div>
      </section>

      <section aria-labelledby="work-heading" className="mt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 id="work-heading" className="section-title">
            Where I&apos;ve worked
          </h2>
          <Link href="/experience" className="button-quiet">
            Full history
          </Link>
        </div>
        <dl className="mt-5 max-w-[46rem] divide-y-2 divide-edge border-y-2 border-edge">
          {jobs.map((job) => (
            <div key={job.organization} className="grid gap-x-8 gap-y-0.5 py-4 sm:grid-cols-[11rem_1fr]">
              <dt className="text-soft">{job.date}</dt>
              <dd>
                <span className="font-semibold">{job.organization}</span>, {job.role.toLowerCase()}.{" "}
                {job.highlights[0]}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </PageTransition>
  );
}
