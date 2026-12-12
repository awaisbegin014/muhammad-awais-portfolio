import { awards, education, skillGroups } from "@/data/portfolio";

import { SkillLayers } from "./SkillLayers";

export function About() {
  const layerSkills = skillGroups.flatMap((group) => (group.layer ? [{ ...group, layer: group.layer }] : []));
  const otherSkills = skillGroups.filter((group) => !group.layer);

  return (
    <section id="about" aria-labelledby="about-heading" className="page py-14 md:py-16">
      <h2 id="about-heading" className="section-heading">
        About
      </h2>
      <p className="mt-3 max-w-[64ch] text-lg text-ink-muted">
        I work full-time as a developer while finishing my degree, and lead Git and GitHub workshops on campus. These
        are the tools I use at each layer.
      </p>
      <SkillLayers groups={layerSkills} />

      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
        <dl id="skills" className="space-y-3">
          {otherSkills.map((group) => (
            <div key={group.title}>
              <dt className="font-bold">{group.title}</dt>
              <dd className="text-ink-muted">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <div id="education">
          <h3 className="text-xl font-bold">Education</h3>
          <ul className="mt-3 space-y-4">
            {education.map((item) => (
              <li key={item.title}>
                <p className="font-semibold">{item.title}</p>
                <p className="text-ink-muted">{item.place}</p>
                <p className="text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold">Awards</h3>
          <ul className="mt-3 space-y-3">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="font-semibold">{award.title}</p>
                <p className="text-ink-muted">{award.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
