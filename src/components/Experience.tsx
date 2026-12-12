import { jobs, universityRoles, type Experience as Role } from "@/data/portfolio";

import { Timeline, type TimelineItem } from "./Timeline";

/** Counts months, so "2026-07" and "2026-08" are one apart. */
function toMonths(date: string) {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

function buildTimeline() {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const roles = [
    ...jobs.map((role) => ({ ...role, kind: "job" as const })),
    ...universityRoles.map((role) => ({ ...role, kind: "university" as const })),
  ].sort((a, b) => toMonths(a.start) - toMonths(b.start));
  const start = toMonths(roles[0].start);
  const total = end - start;
  const items: TimelineItem[] = roles.map((role) => ({
    name: role.organization,
    kind: role.kind,
    offset: (toMonths(role.start) - start) / total,
    length: ((role.end ? toMonths(role.end) + 1 : end) - toMonths(role.start)) / total,
  }));
  const years = [];
  for (let month = Math.ceil(start / 12) * 12; month < end; month += 12) {
    years.push({ label: String(month / 12), offset: (month - start) / total });
  }
  return { items, years };
}

function Job({ job }: { job: Role }) {
  return (
    <li className="grid gap-x-14 gap-y-4 border-t border-line-strong pt-8 md:grid-cols-[1fr_2fr]">
      <div>
        <h3 className="text-2xl font-bold tracking-tight">{job.organization}</h3>
        <p className="mt-1">{job.role}</p>
        <p className="text-ink-muted">
          {job.date}
          {job.place && ` (${job.place})`}
        </p>
      </div>
      <ul className="max-w-[64ch] space-y-3 text-lg">
        {job.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </li>
  );
}

export function Experience() {
  const { items, years } = buildTimeline();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-surface py-24 md:py-32">
      <div className="page">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <p className="mt-5 max-w-[52ch] text-xl text-ink-muted">
          <span className="font-semibold text-accent">Jobs in blue</span>, university roles in gray. I took on all
          of them alongside my degree.
        </p>
        <div className="mt-12">
          <Timeline items={items} years={years} />
        </div>

        <ol className="mt-20 space-y-12">
          {jobs.map((job) => (
            <Job key={job.organization} job={job} />
          ))}
        </ol>

        <h3 className="mt-20 text-3xl font-bold tracking-tight">At university</h3>
        <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          {universityRoles.map((role) => (
            <li key={role.organization}>
              <h4 className="text-xl font-semibold">{role.organization}</h4>
              <p>{role.role}</p>
              <p className="text-ink-muted">{role.date}</p>
              {role.highlights.map((highlight) => (
                <p key={highlight} className="mt-2">
                  {highlight}
                </p>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
