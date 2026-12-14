const DAY = 24 * 60 * 60 * 1000;
const WEEKS = 26;
const PAGE_SIZE = 100;

export type Activity = { total: number; days: { date: string; count: number }[] };

const dateOf = (time: number) => new Date(time).toISOString().slice(0, 10);

async function searchCommits(username: string, since: string, page: number) {
  const query = new URLSearchParams({
    q: `author:${username} author-date:>=${since}`,
    sort: "author-date",
    per_page: String(PAGE_SIZE),
    page: String(page),
  });
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/search/commits?${query}`, {
    headers: {
      Accept: "application/vnd.github+json",
      // Optional. Without it GitHub allows fewer requests, which is enough for one refresh a day.
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    next: { revalidate: 24 * 60 * 60 },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`GitHub answered with ${response.status}`);
  return (await response.json()) as { total_count: number; items: { commit: { author: { date: string } } }[] };
}

/**
 * My public commits per day for the last 26 weeks, starting on a Sunday.
 * Returns null when GitHub can't be reached during a build, so the page can
 * leave the section out. Later it throws, and Next.js keeps the last good page.
 */
export async function getActivity(username: string): Promise<Activity | null> {
  const today = Date.parse(dateOf(Date.now()));
  const start = today - (new Date(today).getUTCDay() + (WEEKS - 1) * 7) * DAY;

  try {
    const first = await searchCommits(username, dateOf(start), 1);
    // GitHub returns at most 1,000 results for a search.
    const pages = Math.min(10, Math.ceil(first.total_count / PAGE_SIZE));
    const rest = await Promise.all(
      Array.from({ length: Math.max(0, pages - 1) }, (_, index) => searchCommits(username, dateOf(start), index + 2)),
    );

    const counts = new Map<string, number>();
    for (const { commit } of [first, ...rest].flatMap((result) => result.items)) {
      const date = commit.author.date.slice(0, 10);
      counts.set(date, (counts.get(date) ?? 0) + 1);
    }

    const days = [];
    for (let time = start; time <= today; time += DAY) {
      days.push({ date: dateOf(time), count: counts.get(dateOf(time)) ?? 0 });
    }
    return { total: first.total_count, days };
  } catch (error) {
    const isServing = process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
    if (isServing) throw error;
    console.warn("GitHub activity is not available:", error);
    return null;
  }
}
