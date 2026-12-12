import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { GitGraph } from "@/components/GitGraph";
import { PageTransition } from "@/components/PageTransition";
import { ProjectCard } from "@/components/ProjectCard";
import { awards, community, education, jobs, owner, skillGroups } from "@/data/portfolio";
import { featuredProjects } from "@/data/projects";
import type { Layer } from "@/data/traces";

import portrait from "../../public/portrait.webp";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const order = (value: number) => ({ "--order": value }) as CSSProperties;

function Highlight({ children, color, index }: { children: string; color: string; index: number }) {
  return (
    <span className="highlight" style={{ "--mark": `var(--color-${color}-mark)`, "--order": index } as CSSProperties}>
      {children}
    </span>
  );
}

const layerCard: Record<Layer, string> = {
  interface: "bg-sky",
  server: "bg-sage",
  data: "bg-butter",
};

export default function HomePage() {
  const [current, intern, contract] = jobs;
  const [firstProject, ...otherProjects] = featuredProjects;
  const [degree, school] = education;

  return (
    <PageTransition>
      <section className="page grid items-center gap-12 pb-14 pt-10 lg:min-h-[min(calc(100svh-3.75rem),42rem)] lg:grid-cols-[6fr_5fr] lg:gap-12 lg:py-8">
        <div>
          <h1 className="text-[2.625rem] font-bold leading-[1.08] tracking-tight sm:text-6xl xl:text-[4rem]">
            <span className="rise block">
              I build the{" "}
              <Highlight color="sky" index={0}>
                interface
              </Highlight>
              ,
            </span>
            <span className="rise block" style={order(1)}>
              the{" "}
              <Highlight color="sage" index={1}>
                server
              </Highlight>{" "}
              and
            </span>
            <span className="rise block" style={order(2)}>
              the{" "}
              <Highlight color="butter" index={2}>
                database
              </Highlight>
              .
            </span>
          </h1>
          <p className="rise mt-6 max-w-[46ch] text-xl text-ink-soft" style={order(4)}>
            I&apos;m <strong className="font-semibold text-ink">{owner.name}</strong>, a full-stack developer at Yellow
            Solutions in Karachi. I built the company&apos;s internal CRM and delivered five client websites.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-lg" style={order(5)}>
            <Link href="/projects" transitionTypes={["nav-forward"]} className="button">
              See my projects
            </Link>
            <Link href="/contact" transitionTypes={["nav-forward"]} className="link">
              Get in touch
            </Link>
          </div>
        </div>
        <div className="portrait">
          <div aria-hidden="true" className="portrait-backdrop" />
          <Image
            src={portrait}
            alt={owner.name}
            preload
            quality={90}
            sizes="(min-width: 1024px) 432px, 90vw"
            className="portrait-photo"
          />
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="bg-paper py-16 md:py-20">
        <div className="page">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id="projects-heading" className="section-title">
              Selected projects
            </h2>
            <Link href="/projects" transitionTypes={["nav-forward"]} className="link">
              All projects
            </Link>
          </div>
          <div className="mt-8">
            <ProjectCard project={firstProject} wide />
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="page grid gap-x-14 gap-y-10 py-16 md:py-20 lg:grid-cols-[1fr_2fr]"
      >
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="experience-heading" className="section-title">
            Experience
          </h2>
          <p className="mt-3 max-w-[38ch] text-lg text-ink-soft">
            My career so far, drawn like a Git history. The main line is my degree, and each job is a branch.
          </p>
        </div>
        <GitGraph
          jobs={[current, intern, contract]}
          degree={
            <>
              <h3 className="text-xl font-bold leading-[1.9rem]">Started Computer Science at FAST-NUCES</h3>
              <p className="text-ink-muted">2023, graduating in 2027</p>
            </>
          }
        />
      </section>

      <section id="skills" aria-labelledby="skills-heading" className="bg-paper py-16 md:py-20">
        <div className="page">
          <h2 id="skills-heading" className="section-title">
            Skills and education
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className={`rounded-2xl p-6 ${group.layer ? layerCard[group.layer] : "bg-white"}`}
              >
                <dt className="text-xl font-bold">{group.title}</dt>
                <dd className="mt-1.5">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[degree, school].map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p>{item.place}</p>
                <p className="text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="community-heading" className="page py-16 md:py-20">
        <h2 id="community-heading" className="section-title">
          Community and awards
        </h2>
        <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-[3fr_2fr]">
          <ul className="space-y-5">
            {community.map((item) => (
              <li key={item.title}>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-ink-muted">{item.role}</p>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
          <ul className="space-y-3 self-start rounded-2xl bg-lilac p-6 md:p-7">
            {awards.map((award) => (
              <li key={award} className="text-lg font-semibold">
                {award}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page pb-16 md:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-3xl bg-sage p-8 md:p-12">
          <div>
            <h2 className="section-title">Have a role or a project in mind?</h2>
            <p className="mt-2 text-lg text-ink-soft">Send me a message and it lands straight in my inbox.</p>
          </div>
          <Link href="/contact" transitionTypes={["nav-forward"]} className="button text-lg">
            Contact me
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
