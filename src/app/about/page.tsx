import type { Metadata } from "next";

import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";
import { awards, community, education, focusAreas, owner, skillGroups, socialImage } from "@/data/portfolio";

const description = "Muhammad Awais builds intelligent software systems end to end, from product interfaces to model-driven features.";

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
        I&apos;m {owner.name}, a software engineer who builds intelligent systems end to end.
      </PageHeading>
      <p className="mt-4 max-w-[60ch]">
        Alongside my Computer Science degree, I have built client products and internal systems from interface to
        deployment, integrated model-driven features into real workflows, and led Git and GitHub workshops on campus.
        My current computer vision research strengthens the same practice through experiments and evaluation.
      </p>

      <section aria-labelledby="focus-heading" className="mt-14">
        <h2 id="focus-heading" className="section-title">
          One end-to-end practice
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
          <h3 className="text-xl">Research in the same loop</h3>
          <p className="mt-2 max-w-[66ch]">
            My current computer vision work applies the same standard I use in production software: define the problem,
            run disciplined experiments, evaluate failure cases and communicate the result clearly.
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
