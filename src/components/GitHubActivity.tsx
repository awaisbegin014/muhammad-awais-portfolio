import { owner } from "@/data/portfolio";
import { getActivity } from "@/lib/github";

const shades = ["bg-card", "bg-deep/55", "bg-deep", "bg-soft", "bg-ink"];

const shadeFor = (count: number) => shades[count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 12 ? 3 : 4];

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });

/** My real public commits, one square a day and one column a week. Refreshed once a day. */
export async function GitHubActivity() {
  const activity = await getActivity(owner.github.split("/").pop()!);
  if (!activity || activity.total === 0) return null;

  return (
    <section aria-labelledby="activity-heading" className="mt-14 max-w-[48rem]">
      <div className="flex items-center justify-between gap-x-4 sm:justify-start">
        <h2 id="activity-heading" className="section-title">
          Lately on GitHub
        </h2>
        <a href={owner.github} target="_blank" rel="noreferrer" className="button-quiet shrink-0">
          My profile
        </a>
      </div>
      <p className="mt-2 text-soft">
        {activity.total} public commits in the last six months. Each square is a day, and stronger squares are busier days.
      </p>
      <div aria-hidden="true" className="panel mt-5 bg-light p-3 sm:p-5">
        <div className="grid grid-flow-col grid-cols-[repeat(26,minmax(0,1fr))] grid-rows-7 gap-[3px] sm:gap-1">
          {activity.days.map(({ date, count }) => (
            <span
              key={date}
              title={`${count} ${count === 1 ? "commit" : "commits"} on ${format(date, { day: "numeric", month: "long" })}`}
              className={`aspect-square rounded-[2px] sm:rounded-[3px] ${shadeFor(count)}`}
            />
          ))}
        </div>
        <p className="mt-3 flex justify-between text-sm text-soft">
          <span>{format(activity.days[0].date, { month: "long", year: "numeric" })}</span>
          <span>Today</span>
        </p>
      </div>
    </section>
  );
}
