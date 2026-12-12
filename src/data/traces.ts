import type { IconName } from "@/components/PixelIcon";

export type Layer = "interface" | "server" | "data";

export const layers: Record<Layer, { label: string; icon: IconName }> = {
  interface: { label: "Interface", icon: "window" },
  server: { label: "Server", icon: "server" },
  data: { label: "Data", icon: "database" },
};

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

// Only link to code I wrote. Links are pinned to a commit so line numbers stay correct.
const forked: Repository = { name: "FORKED-NUCES", commit: "9e083a4abae37134637cfb9ddd4cfb710f552c3f" };
const applywise: Repository = { name: "ApplyWise", commit: "ab0b07440a9858387c6e391ac52c586cc65a5693" };
const psx: Repository = { name: "psx-portfolio-analyzer", commit: "2d3f71ffb4c37782d404e4d189d93b724099e2b9" };

function source(repository: Repository, path: string, start: number, end: number): TraceStep["source"] {
  // Drop folders and the timestamp that prefixes migration files.
  const file = path.slice(path.lastIndexOf("/") + 1).replace(/^\d+_/, "");
  return {
    label: `${file}:${start}`,
    href: `https://github.com/awaisbegin014/${repository.name}/blob/${repository.commit}/${path}#L${start}-L${end}`,
  };
}

export const forkedTrace: Trace = {
  action: "A project owner accepts a contributor",
  steps: [
    {
      layer: "interface",
      title: "The owner presses Accept",
      detail: "The page sends the decision, then refreshes the request, the project and the notifications.",
      source: source(forked, "client/src/app/(platform)/collaborations/page.tsx", 109, 146),
    },
    {
      layer: "server",
      title: "Next.js passes it on",
      detail: "The browser never talks to Django directly. A small route checks the request and forwards it.",
      source: source(forked, "client/src/app/api/collaboration-requests/[requestId]/route.ts", 9, 19),
    },
    {
      layer: "data",
      title: "Both records are locked",
      detail: "The issue and the request are locked first, so two people can't change them at the same moment.",
      source: source(forked, "server/projects/views.py", 545, 558),
    },
    {
      layer: "server",
      title: "Django checks who may decide",
      detail: "Owners answer applications and students answer invitations. Anyone else gets a 403.",
      source: source(forked, "server/projects/views.py", 569, 590),
    },
    {
      layer: "data",
      title: "The answer and the alert save together",
      detail: "The new status and the notification share one transaction, so nobody misses a decision.",
      source: source(forked, "server/projects/views.py", 622, 651),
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

export const psxTrace: Trace = {
  action: "An investor uploads a trade history",
  steps: [
    {
      layer: "interface",
      title: "They drop in a CSV file",
      detail: "Drag and drop or the file picker both work, and the file stays on the page until it is sent.",
      source: source(psx, "client/src/components/FileUpload.tsx", 15, 28),
    },
    {
      layer: "server",
      title: "The file stays in memory",
      detail: "Express reads one size-limited file and never writes it to disk, so no trades are kept.",
      source: source(psx, "server/src/routes/portfolio-route.ts", 13, 19),
    },
    {
      layer: "server",
      title: "Every row is checked",
      detail: "Problems are collected with their row numbers, so the user can fix them all in one go.",
      source: source(psx, "server/src/services/csv-parser.ts", 123, 143),
    },
    {
      layer: "data",
      title: "Prices come from the server",
      detail: "Current prices are read from a file the server owns. An upload can't change them.",
      source: source(psx, "server/src/services/price-loader.ts", 5, 16),
    },
    {
      layer: "server",
      title: "Holdings are worked out in order",
      detail: "Trades run by date with exact decimals, and selling more shares than you hold is refused.",
      source: source(psx, "server/src/domain/portfolio-calculator.ts", 91, 137),
    },
  ],
};
