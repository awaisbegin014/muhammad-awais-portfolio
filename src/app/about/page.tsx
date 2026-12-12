import type { Metadata } from "next";
import Image from "next/image";

import { PageHeading } from "@/components/PageHeading";
import { PageTransition } from "@/components/PageTransition";
import { PixelIcon } from "@/components/PixelIcon";
import { awards, community, education, owner, skillGroups } from "@/data/portfolio";
import { layers } from "@/data/traces";

import portrait from "../../../public/portrait.webp";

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
      <div className="grid items-end gap-x-12 gap-y-8 md:grid-cols-[3fr_2fr]">
        <div className="self-center">
          <PageHeading icon="person" title="About me">
            I&apos;m {owner.name}, a full-stack developer at Yellow Solutions in Karachi.
          </PageHeading>
          <p className="mt-4 max-w-[54ch]">
            I work full-time while finishing my Computer Science degree, and I lead Git and GitHub workshops on campus.
            I build client websites, internal business systems and apps that several companies share.
          </p>
        </div>
        <div className="panel mx-auto w-full max-w-80 overflow-hidden pt-6">
          <Image src={portrait} alt={owner.name} preload quality={90} sizes="320px" className="h-auto w-full" />
        </div>
      </div>

      <section aria-labelledby="skills-heading" className="mt-14">
        <h2 id="skills-heading" className="section-title">
          What I build with
        </h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="panel p-5">
              <dt className="flex items-center gap-3 font-display text-xl font-bold">
                {group.layer && <PixelIcon name={layers[group.layer].icon} />}
                {group.title}
              </dt>
              <dd className="mt-2">{group.skills.join(", ")}</dd>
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
