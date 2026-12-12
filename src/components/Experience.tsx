import { jobs, universityRoles } from "@/data/portfolio";

import { RoleExplorer, type TimelineRole } from "./RoleExplorer";

/** Counts months, so "2026-07" and "2026-08" are one apart. */
function toMonths(date: string) {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

function buildTimeline() {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const all = [
    ...jobs.map((role) => ({ ...role, kind: "job" as const })),
    ...universityRoles.map((role) => ({ ...role, kind: "university" as const })),
  ].sort((a, b) => toMonths(a.start) - toMonths(b.start));
  const start = toMonths(all[0].start);
  const total = end - start;
  const roles: TimelineRole[] = all.map((role) => ({
    ...role,
    offset: (toMonths(role.start) - start) / total,
    length: ((role.end ? toMonths(role.end) + 1 : end) - toMonths(role.start)) / total,
  }));
  const years = [];
  for (let month = Math.ceil(start / 12) * 12; month < end; month += 12) {
    years.push({ label: String(month / 12), offset: (month - start) / total });
  }
  return { roles, years };
}

export function Experience() {
  const { roles, years } = buildTimeline();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="page py-14 md:py-16">
      <h2 id="experience-heading" className="section-heading">
        Experience
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">
        Select a role to read about it. <span className="font-semibold text-interface">Jobs are blue</span> and
        university roles are gray.
      </p>
      <RoleExplorer roles={roles} years={years} initial={jobs[0].organization} />
    </section>
  );
}
