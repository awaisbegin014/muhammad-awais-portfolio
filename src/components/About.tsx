import { awards, education, skillGroups } from "@/data/portfolio";
import type { Layer } from "@/data/traces";

const titleColor: Record<Layer, string> = {
  interface: "text-interface",
  server: "text-server",
  data: "text-data",
};

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="page py-24">
      <h2 id="about-heading" className="section-heading">
        About
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">
        I work full-time as a developer while finishing my degree, and lead Git and GitHub workshops on campus. I
        build client websites, internal business systems and multi-tenant applications.
      </p>

      <h3 id="skills" className="mt-14 text-2xl font-semibold tracking-tight">
        What I work with
      </h3>
      <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <dt className={`text-lg font-semibold ${group.layer ? titleColor[group.layer] : ""}`}>{group.title}</dt>
            <dd className="mt-1">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h3 id="education" className="text-2xl font-semibold tracking-tight">
            Education
          </h3>
          <ul className="mt-5 space-y-5">
            {education.map((item) => (
              <li key={item.title}>
                <p className="text-lg font-semibold">{item.title}</p>
                <p>{item.place}</p>
                <p className="text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">Awards</h3>
          <ul className="mt-5 space-y-5">
            {awards.map((award) => (
              <li key={award.title}>
                <p className="text-lg font-semibold">{award.title}</p>
                <p className="text-ink-muted">{award.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
