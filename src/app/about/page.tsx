import type { Metadata } from "next";

import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";
import { awards, community, education, owner, skillGroups } from "@/data/portfolio";
import { layers } from "@/data/traces";

const description = "Who Muhammad Awais is, the tools used, education, community work and awards.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About", description, url: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeading icon="person" title="About me">
        I&apos;m {owner.name}, a software developer from <span className="whitespace-nowrap">FAST-NUCES</span> in Karachi.
      </PageHeading>
      <p className="mt-4 max-w-[60ch]">
        I work full-time while finishing my Computer Science degree, and I lead Git and GitHub workshops on campus. I
        build client websites, internal business systems and AI features such as chatbots and résumé analysis.
      </p>

      <section aria-labelledby="skills-heading" className="mt-14">
        <h2 id="skills-heading" className="section-title">
          What I build with
        </h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="panel p-4 sm:p-5">
              <dt className="flex items-center gap-3 font-display text-xl font-bold">
                {group.layer && <PixelIcon name={layers[group.layer].icon} />}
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
