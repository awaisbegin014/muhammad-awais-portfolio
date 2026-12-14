import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FeaturedProject } from "@/components/FeaturedProject";
import { JobLog } from "@/components/JobLog";
import { PageTransition } from "@/components/PageTransition";
import { Pipeline } from "@/components/Pipeline";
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
          <p className="lead mt-4 max-w-[42ch] [&_strong]:font-semibold [&_strong]:text-accent">
            I&apos;m a <strong>software developer</strong> in my final year of Computer Science at{" "}
            <span className="whitespace-nowrap">FAST-NUCES</span>. I spend my days building software and{" "}
            <strong>AI</strong> projects, and my curious hours on <strong>research</strong>. This is my corner of the web,
            where I keep what I&apos;ve made and what I&apos;m figuring out next.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/projects" className="button">
              See my projects
            </Link>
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
