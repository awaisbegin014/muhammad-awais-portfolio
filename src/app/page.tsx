import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageTransition } from "@/components/PageTransition";
import { Pipeline } from "@/components/Pipeline";
import { ProjectCard } from "@/components/ProjectCard";
import { jobs, owner } from "@/data/portfolio";
import { projects } from "@/data/projects";

import portrait from "../../public/portrait.webp";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageTransition>
      <div className="grid items-center gap-x-12 gap-y-8 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="page-title">Hey, I&apos;m Awais.</h1>
          <p className="lead mt-4 max-w-[40ch]">
            I&apos;m a software developer studying Computer Science at{" "}
            <span className="whitespace-nowrap">FAST-NUCES</span>. When someone says{" "}
            <span className="font-semibold text-ink">&ldquo;there must be an easier way,&rdquo;</span> I like to build it,
            from the web app to the AI behind it.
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
            Latest builds
          </h2>
          <Link href="/projects" className="button-quiet shrink-0">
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
        <div className="flex items-center justify-between gap-x-4 sm:justify-start">
          <h2 id="work-heading" className="section-title">
            Where I&apos;ve worked
          </h2>
          <Link href="/experience" className="button-quiet shrink-0">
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
