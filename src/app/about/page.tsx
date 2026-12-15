import type { Metadata } from "next";

import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";
import { awards, community, education, focusAreas, owner, skillGroups, socialImage } from "@/data/portfolio";

const description = "Muhammad Awais works across full-stack product engineering, applied AI and computer vision research.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About", description, url: "/about", images: [socialImage] },
  twitter: { title: "About", description, images: [socialImage.url] },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeading icon="person" title="About me">
        I&apos;m {owner.name}, a software developer working where product engineering, AI and research overlap.
      </PageHeading>
      <p className="mt-4 max-w-[60ch]">
        I work full-time while finishing my Computer Science degree, and I lead Git and GitHub workshops on campus. I
        build client products and internal systems end to end, develop AI features where they improve a real workflow,
        and currently pursue computer vision research alongside that work.
      </p>

      <section aria-labelledby="focus-heading" className="mt-14">
        <h2 id="focus-heading" className="section-title">
          Three connected directions
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {focusAreas.map((area) => (
            <article key={area.title} className="panel p-5">
              <PixelIcon name={area.icon} className="size-7" />
              <h3 className="mt-4 text-xl">{area.title}</h3>
              <p className="mt-2 text-soft">{area.description}</p>
            </article>
          ))}
        </div>
        <div className="panel mt-4 border-l-4 border-l-accent p-5 sm:p-6">
          <h3 className="text-xl">Current research direction</h3>
          <p className="mt-2 max-w-[66ch]">
            I am working on computer vision research with an emphasis on disciplined experiments, evaluation and clear
            reporting. Public notes and results will appear here when the work is ready to share.
          </p>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="mt-14">
        <h2 id="skills-heading" className="section-title">
          What I build with
        </h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="panel p-4 sm:p-5">
              <dt className="flex items-center gap-3 font-display text-xl font-bold">
                <PixelIcon name={group.icon} />
                {group.title}
              </dt>
              <dd className="mt-1.5 sm:mt-2">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
        <section aria-labelledby="education-heading">
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <ul className="mt-5 space-y-5">
            {education.map((item) => (
              <li key={item.title}>
                <h3 className="text-xl">{item.title}</h3>
                <p>{item.place}</p>
                <p className="text-soft">{item.detail}</p>
              </li>
            ))}
          </ul>
          <h2 className="section-title mt-12">Awards</h2>
          <ul className="mt-5 list-disc space-y-1.5 pl-5 marker:text-accent">
            {awards.map((award) => (
              <li key={award}>{award}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="community-heading">
          <h2 id="community-heading" className="section-title">
            Community
          </h2>
          <ul className="mt-5 space-y-5">
            {community.map((item) => (
              <li key={item.title}>
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-soft">{item.role}</p>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageTransition>
  );
}
