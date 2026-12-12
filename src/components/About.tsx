import Image from "next/image";

import { awards, education, owner, skillGroups } from "@/data/portfolio";

import { SkillLayers } from "./SkillLayers";

export function About() {
  const layerSkills = skillGroups.flatMap((group) => (group.layer ? [{ ...group, layer: group.layer }] : []));
  const otherSkills = skillGroups.filter((group) => !group.layer);

  return (
    <section id="about" aria-labelledby="about-heading" className="page py-24 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <div>
          <h2 id="about-heading" className="section-heading">
            About
          </h2>
          <p className="mt-5 max-w-[46ch] text-xl leading-relaxed">
            I work full-time as a developer while finishing my degree, and lead Git and GitHub workshops on campus. I
            build client websites, internal business systems and multi-tenant applications.
          </p>
        </div>
        <div className="aspect-square w-full max-w-[22.5rem] overflow-hidden rounded-2xl md:justify-self-end">
          {/* Scaled slightly to crop the dark edges in the original photo. */}
          <Image
            src="/profile.jpg"
            width={400}
            height={400}
            sizes="(min-width: 768px) 360px, 100vw"
            alt={owner.name}
            className="size-full scale-105 object-cover"
          />
        </div>
      </div>

      <h3 id="skills" className="mt-20 text-3xl font-bold tracking-tight">
        What I work with
      </h3>
      <SkillLayers groups={layerSkills} />
      <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {otherSkills.map((group) => (
          <div key={group.title}>
            <dt className="text-xl font-semibold">{group.title}</dt>
            <dd className="mt-1.5 text-ink-muted">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-20 grid gap-14 md:grid-cols-2">
        <div>
          <h3 id="education" className="text-3xl font-bold tracking-tight">
            Education
          </h3>
          <ul className="mt-6 space-y-6">
            {education.map((item) => (
              <li key={item.title}>
                <p className="text-xl font-semibold">{item.title}</p>
                <p>{item.place}</p>
                <p className="text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-3xl font-bold tracking-tight">Awards</h3>
          <ul className="mt-6 space-y-6">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="text-xl font-semibold">{award.title}</p>
                <p className="text-ink-muted">{award.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
