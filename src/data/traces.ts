import type { IconName } from "@/components/PixelIcon";

export type Layer = "interface" | "server" | "data";

export const layers: Record<Layer, { label: string; icon: IconName }> = {
  interface: { label: "Interface", icon: "window" },
  server: { label: "Server", icon: "server" },
  data: { label: "Data", icon: "database" },
};

export type TraceStep = {
  layer: Layer;
  /** Three words or so. */
  title: string;
  /** One short line. */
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
    // Folder names such as [requestId] have to be encoded, or GitHub answers with a 404.
    href: `https://github.com/awaisbegin014/${repository.name}/blob/${repository.commit}/${encodeURI(path)}#L${start}-L${end}`,
  };
}

export const forkedTrace: Trace = {
  action: "A project owner accepts a contributor",
  steps: [
    {
      layer: "interface",
      title: "Press Accept",
      detail: "The owner sends a decision.",
      source: source(forked, "client/src/app/(platform)/collaborations/page.tsx", 109, 146),
    },
    {
      layer: "server",
      title: "Pass it on",
      detail: "Next.js checks it and forwards it.",
      source: source(forked, "client/src/app/api/collaboration-requests/[requestId]/route.ts", 9, 19),
    },
    {
      layer: "data",
      title: "Lock the records",
      detail: "Two people can't change them at once.",
      source: source(forked, "server/projects/views.py", 545, 558),
    },
    {
      layer: "server",
      title: "Check access",
      detail: "Only the right person can decide.",
      source: source(forked, "server/projects/views.py", 569, 590),
    },
    {
      layer: "data",
      title: "Save and notify",
      detail: "Both happen together, or not at all.",
      source: source(forked, "server/projects/views.py", 622, 651),
    },
  ],
};

export const applywiseTrace: Trace = {
  action: "A job seeker checks a résumé",
  steps: [
    {
      layer: "interface",
      title: "Upload a résumé",
      detail: "The form says what happens to the file.",
      source: source(applywise, "src/ApplyWise.Web/Views/ResumeAnalyzer/Index.cshtml", 46, 58),
    },
    {
      layer: "server",
      title: "Check the file",
      detail: "The content must match its type.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeStorage/ResumeIngestionService.cs", 207, 227),
    },
    {
      layer: "server",
      title: "Read the text",
      detail: "A separate process, stopped if it hangs.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/ResumeTextExtractorService.cs", 101, 129),
    },
    {
      layer: "server",
      title: "Score it",
      detail: "Fixed rules decide. AI only explains.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/AtsReadinessScorer.cs", 38, 68),
    },
    {
      layer: "data",
      title: "Save the report",
      detail: "Only that user can open it.",
      source: source(applywise, "src/ApplyWise.Web/Services/ResumeAnalysis/ResumeAnalysisStore.cs", 73, 90),
    },
  ],
};

export const psxTrace: Trace = {
  action: "An investor uploads a trade history",
  steps: [
    {
      layer: "interface",
      title: "Drop in a CSV",
      detail: "Drag it in or pick a file.",
      source: source(psx, "client/src/components/FileUpload.tsx", 15, 28),
    },
    {
      layer: "server",
      title: "Read the file",
      detail: "Kept in memory, never on disk.",
      source: source(psx, "server/src/routes/portfolio-route.ts", 13, 19),
    },
    {
      layer: "server",
      title: "Check every row",
      detail: "Errors come with row numbers.",
      source: source(psx, "server/src/services/csv-parser.ts", 123, 143),
    },
    {
      layer: "data",
      title: "Load the prices",
      detail: "From the server, not the upload.",
      source: source(psx, "server/src/services/price-loader.ts", 5, 16),
    },
    {
      layer: "server",
      title: "Add it all up",
      detail: "Exact decimals, in date order.",
      source: source(psx, "server/src/domain/portfolio-calculator.ts", 91, 137),
    },
  ],
};
