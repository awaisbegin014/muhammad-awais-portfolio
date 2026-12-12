export type Layer = "interface" | "server" | "data";

export const layers: { id: Layer; label: string }[] = [
  { id: "interface", label: "Interface" },
  { id: "server", label: "Server" },
  { id: "data", label: "Data" },
];

export type TraceStep = {
  layer: Layer;
  title: string;
  detail: string;
  source: { label: string; href: string };
};

export type Trace = {
  action: string;
  steps: TraceStep[];
};

type Repository = { name: string; commit: string };

// Links are pinned to a commit so line numbers stay correct as the repos change.
const forked: Repository = { name: "FORKED-NUCES", commit: "f2ea56487e36aadc2858052ce5d6ac17f2bd6df6" };
const applywise: Repository = { name: "ApplyWise", commit: "ab0b07440a9858387c6e391ac52c586cc65a5693" };
const guilty: Repository = { name: "Guilty-by-Data", commit: "7e78d954f18048f0b4315abee53b407a90a78eb0" };

function source(repository: Repository, path: string, start: number, end: number): TraceStep["source"] {
  // Drop folders and the timestamp that prefixes migration files.
  const file = path.slice(path.lastIndexOf("/") + 1).replace(/^\d+_/, "");
  return {
    label: `${file}:${start}`,
    href: `https://github.com/awaisbegin014/${repository.name}/blob/${repository.commit}/${path}#L${start}-L${end}`,
  };
}

export const forkedTrace: Trace = {
  action: "A project owner closes an issue",
  steps: [
    {
      layer: "interface",
      title: "The owner picks who helped",
      detail: "The form sends the issue together with every student who contributed to it.",
      source: source(forked, "client/src/app/(platform)/components/CloseIssueForm.tsx", 78, 95),
    },
    {
      layer: "server",
      title: "Next.js adds the session",
      detail: "The access token lives in an HTTP-only cookie, so scripts in the browser can't read it.",
      source: source(forked, "client/src/app/api/issues/close-with-collaborator/route.ts", 8, 46),
    },
    {
      layer: "server",
      title: "Django checks ownership",
      detail: "Only the owner of the project can close its issues. Anyone else gets a 403.",
      source: source(forked, "server/projects/views.py", 121, 126),
    },
    {
      layer: "data",
      title: "Both changes save together",
      detail: "One transaction closes the issue and credits the contributors. If either part fails, neither is saved.",
      source: source(forked, "server/projects/views.py", 143, 151),
    },
    {
      layer: "interface",
      title: "The project page refreshes",
      detail: "The cached project and contributor list are refetched, so the new credit appears without a reload.",
      source: source(forked, "client/src/app/(platform)/components/CloseIssueForm.tsx", 105, 117),
    },
  ],
};

export const applywiseTrace: Trace = {
  action: "A job seeker checks a résumé",
  steps: [
    {
      layer: "interface",
      title: "They upload a PDF or DOCX",
      detail: "The form explains what will happen to the file before anything is sent.",
      source: source(applywise, "src/ApplyWise.Web/Views/ResumeAnalyzer/Index.cshtml", 46, 58),
    },
    {
      layer: "server",
      title: "The file has to prove its type",
      detail: "The first bytes must match the extension, so renaming a file to .pdf isn't enough.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeStorage/ResumeIngestionService.cs", 207, 227),
    },
    {
      layer: "server",
      title: "A separate process reads it",
      detail: "If a broken or hostile file takes too long, that process is stopped and the website keeps running.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/ResumeTextExtractorService.cs", 101, 129),
    },
    {
      layer: "server",
      title: "Fixed rules set the score",
      detail: "The same résumé always scores the same. Gemini can explain the result but never changes it.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/AtsReadinessScorer.cs", 38, 68),
    },
    {
      layer: "data",
      title: "The report belongs to one account",
      detail: "SQL Server stores it against the user who asked. Other accounts get a 404.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/ResumeAnalysisStore.cs", 73, 90),
    },
  ],
};

export const guiltyTrace: Trace = {
  action: "A team submits its answers",
  steps: [
    {
      layer: "interface",
      title: "The team presses submit",
      detail: "Drafts are kept in the browser until now, so refreshing mid-round doesn't lose any work.",
      source: source(guilty, "src/store/useAppStore.ts", 1269, 1273),
    },
    {
      layer: "server",
      title: "The API checks who is asking",
      detail: "It verifies the sign-in, rejects malformed answers and confirms the account is a registered team.",
      source: source(guilty, "api/submit-round.ts", 117, 154),
    },
    {
      layer: "data",
      title: "Each team gets one submission",
      detail: "A unique rule on team and round means a double click returns the first result, not a second entry.",
      source: source(guilty, "supabase/migrations/202604170002_submission_timer_rpc_and_bundle.sql", 213, 253),
    },
    {
      layer: "data",
      title: "Scores and standings update together",
      detail: "One database function marks the answers and updates the leaderboard, so the two can't disagree.",
      source: source(guilty, "supabase/migrations/202604170002_submission_timer_rpc_and_bundle.sql", 346, 410),
    },
    {
      layer: "interface",
      title: "Every leaderboard changes",
      detail: "Supabase sends the new row to each connected screen. Nobody has to refresh.",
      source: source(guilty, "src/App.tsx", 246, 257),
    },
  ],
};
