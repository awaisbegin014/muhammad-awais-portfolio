import { jobs } from "@/data/portfolio";

import { RoleExplorer, type TimelineRole } from "./RoleExplorer";

/** Counts months, so "2026-07" and "2026-08" are one apart. */
function toMonths(date: string) {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

function buildTimeline() {
  const now = new Date();
  const end = now.getFullYear() * 12 + now.getMonth() + 1;
  const start = Math.min(...jobs.map((job) => toMonths(job.start)));
  const total = end - start;
  const roles: TimelineRole[] = jobs.map((job) => ({
    ...job,
    offset: (toMonths(job.start) - start) / total,
    length: ((job.end ? toMonths(job.end) + 1 : end) - toMonths(job.start)) / total,
  }));

  // Label every third month, or every sixth once the period passes two years.
  const step = total > 24 ? 6 : 3;
  const ticks = [];
  for (let month = start; month < end; month += step) {
    const date = new Date(Math.floor(month / 12), month % 12);
    ticks.push({
      label: date.toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      offset: (month - start) / total,
    });
  }
  return { roles, ticks };
}

export function Experience() {
  const { roles, ticks } = buildTimeline();

  return (
    <section id="experience" aria-labelledby="experience-heading" className="page py-14 md:py-16">
      <h2 id="experience-heading" className="section-heading">
        Experience
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-ink-muted">Select a company to see what I worked on there.</p>
      <RoleExplorer roles={roles} ticks={ticks} />
    </section>
  );
}
