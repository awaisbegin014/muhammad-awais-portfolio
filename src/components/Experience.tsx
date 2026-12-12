import { jobs, universityRoles } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-surface py-24">
      <div className="page">
        <h2 id="experience-heading" className="section-heading">
          Experience
        </h2>
        <ol className="mt-12 space-y-12">
          {jobs.map((job) => (
            <li key={job.organization} className="grid gap-x-14 gap-y-3 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-xl font-semibold">{job.organization}</h3>
                <p>{job.role}</p>
                <p className="text-ink-muted">
                  {job.date}
                  {job.place && ` (${job.place})`}
                </p>
              </div>
              <ul className="max-w-[68ch] list-disc space-y-2 pl-5 marker:text-ink-muted">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="mt-20 text-2xl font-semibold tracking-tight">At university</h3>
        <ul className="mt-6 grid gap-8 md:grid-cols-3 md:gap-10">
          {universityRoles.map((role) => (
            <li key={role.organization}>
              <h4 className="text-lg font-semibold">{role.organization}</h4>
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
