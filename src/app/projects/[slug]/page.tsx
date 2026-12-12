import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageTransition } from "@/components/PageTransition";
import { ProjectShot } from "@/components/ProjectShot";
import { RequestTrack } from "@/components/RequestTrack";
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
    openGraph: { title: project.name, description: project.summary, url },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <PageTransition>
      <article className="page py-8 md:py-10">
        <Link href="/projects" transitionTypes={["nav-back"]} className="link">
          Back to projects
        </Link>

        <header className="mt-6 grid items-center gap-x-14 gap-y-8 lg:grid-cols-[2fr_3fr]">
          <div>
            <h1 className="page-title">{project.name}</h1>
            <p className="mt-4 text-xl text-ink-soft">{project.summary}</p>
            <p className="mt-4">{project.team}</p>
            <p className="text-ink-muted">{project.tech.join(", ")}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={project.live} target="_blank" rel="noreferrer" className="button">
                Visit the site
              </a>
              <a href={project.github} target="_blank" rel="noreferrer" className="link">
                Source code
              </a>
            </div>
          </div>
          <ProjectShot project={project} sizes="(min-width: 1024px) 660px, 100vw" preload />
        </header>

        <div className="mt-16 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold tracking-tight">The problem</h2>
            <p className="mt-3 max-w-[58ch] text-lg">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-tight">What I built</h2>
            <ul className="mt-3 max-w-[58ch] space-y-3 text-lg">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-14 rounded-3xl bg-lilac p-7 md:p-11">
          <h2 className="text-2xl font-bold tracking-tight">{project.decision.title}</h2>
          <p className="mt-3 max-w-[68ch] text-lg">{project.decision.text}</p>
        </section>

        {project.trace && (
          <section className="mt-16">
            <h2 className="section-title">Follow one request</h2>
            <p className="mb-6 mt-2 max-w-[60ch] text-lg text-ink-soft">
              A real action, step by step. Each file name opens the code I wrote for it.
            </p>
            <RequestTrack trace={project.trace} />
          </section>
        )}

        {project.moreScreens?.map((screen) => (
          <figure key={screen.alt} className="mt-16">
            <div className={`rounded-2xl px-[5%] pt-[5%] ${project.backdrop}`}>
              <Image
                src={screen.image}
                alt={screen.alt}
                quality={90}
                sizes="(min-width: 1152px) 1040px, 100vw"
                className="h-auto w-full rounded-t-lg"
              />
            </div>
            <figcaption className="mt-3 text-ink-muted">{screen.alt}</figcaption>
          </figure>
        ))}

        <nav aria-label="Next project" className="mt-16 border-t border-line pt-8">
          <p className="text-ink-muted">Next project</p>
          <Link
            href={`/projects/${next.slug}`}
            transitionTypes={["nav-forward"]}
            className="link mt-1 inline-block text-2xl"
          >
            {next.name}
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
