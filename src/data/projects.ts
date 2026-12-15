import type { StaticImageData } from "next/image";

import type { IconName } from "@/components/PixelIcon";

import applywise from "../../public/projects/applywise.png";
import forked from "../../public/projects/forked.png";
import guiltyQuestion from "../../public/projects/guilty-question.png";
import guilty from "../../public/projects/guilty.png";
import psx from "../../public/projects/psx.png";
import { applywiseTrace, forkedTrace, psxTrace, type Trace } from "./traces";

type Screenshot = { image: StaticImageData; alt: string };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  /** Who worked on it. Keep this in line with the commit history. */
  team: string;
  problem: string;
  built: string[];
  decision: { title: string; summary: string; text: string };
  tech: string[];
  screenshot: Screenshot;
  moreScreens?: Screenshot[];
  /** A silent clip in public/projects, about ten seconds long and 1280 by 720. It replaces the first screenshot. */
  demo?: { src: string; label: string };
  trace?: Trace;
  icon: IconName;
  /** Shown on the home page, in the order below. Two fit best. */
  featured?: boolean;
  live: string;
  github: string;
};

export const projects: Project[] = [
  {
    slug: "forked-nuces",
    name: "FORKED NUCES",
    summary: "Helps FAST-NUCES students find people to finish their projects with.",
    team: "Team of three",
    problem:
      "Student projects often stop when the semester ends. There was no simple way to show unfinished work and find someone who wanted to help with it.",
    built: [
      "Collaboration requests, where students apply to an issue or owners invite them.",
      "Notifications, an activity leaderboard and project discovery.",
      "Account security, content reporting and moderation tools, and the deployment setup.",
    ],
    decision: {
      title: "Lock first, then decide",
      summary: "Consistent row locking keeps two simultaneous actions from overwriting each other.",
      text: "An owner can accept a request at the same moment a student withdraws it. I lock the issue and the request before reading them, always in the same order. The second action then sees the first one's result instead of overwriting it.",
    },
    tech: ["Next.js", "Django REST Framework", "PostgreSQL", "Redis", "Docker"],
    screenshot: { image: forked, alt: "FORKED NUCES home page with an example project and its open issues" },
    trace: forkedTrace,
    icon: "fork",
    featured: true,
    live: "https://forked-nuces.vercel.app",
    github: "https://github.com/awaisbegin014/FORKED-NUCES",
  },
  {
    slug: "applywise",
    name: "ApplyWise",
    summary: "A private workspace that keeps a whole job search in one place.",
    team: "Solo project",
    problem:
      "A job search ends up scattered across spreadsheets, inboxes and folders of résumé files. It gets hard to know which résumé went where, or what to do next.",
    built: [
      "An application tracker that links each role to its deadline, interviews, notes and the résumé that was sent.",
      "A résumé checker that scores a file and explains every point it adds or removes.",
      "A résumé builder that exports a text-based A4 PDF.",
    ],
    decision: {
      title: "Rules set the score, and AI only explains it",
      summary: "A repeatable rules engine owns the score; the language model only explains the result.",
      text: "Asking a language model for a score gives a different answer each time. I used fixed rules, so the same résumé always gets the same score. Gemini can describe the result in plain language, but it never changes the number.",
    },
    tech: ["ASP.NET Core MVC", "C#", "Entity Framework Core", "SQL Server", "Bootstrap"],
    screenshot: { image: applywise, alt: "ApplyWise job tracker page" },
    trace: applywiseTrace,
    icon: "clipboard",
    featured: true,
    live: "https://applywise.runasp.net",
    github: "https://github.com/awaisbegin014/ApplyWise",
  },
  {
    slug: "psx-portfolio-analyzer",
    name: "PSX Portfolio Analyzer",
    summary: "Turns a list of Pakistan Stock Exchange trades into clear holdings and profit.",
    team: "Solo project",
    problem:
      "A trade history tells you what you bought and sold, but not what you hold now, what it really cost after brokerage, or whether you are ahead.",
    built: [
      "A React page where you drop in a CSV and see your holdings, average cost and unrealised profit.",
      "An Express API that checks every row and explains what is wrong with a bad file.",
      "Automated tests for the parser, the calculator and the API, including a full sample dataset.",
    ],
    decision: {
      title: "Money never touches ordinary decimals",
      summary: "Exact decimal arithmetic prevents small floating-point errors from accumulating across trades.",
      text: "JavaScript numbers can't store values like 0.1 exactly, and small errors add up over many trades. Every calculation uses exact decimals, and rounding happens once, when the answer is sent back.",
    },
    tech: ["React", "TypeScript", "Express", "Zod", "Vitest"],
    screenshot: { image: psx, alt: "PSX Portfolio Analyzer results with total value and a table of holdings" },
    demo: { src: "/projects/psx-demo.mp4", label: "Uploading a CSV of trades and getting the holdings and profit back" },
    trace: psxTrace,
    icon: "chart",
    live: "https://psx-portfolio-analyzer.vercel.app",
    github: "https://github.com/awaisbegin014/psx-portfolio-analyzer",
  },
  {
    slug: "guilty-by-data",
    name: "Guilty by Data",
    summary: "A murder mystery that student teams solve with data analysis.",
    team: "Team of two. I led the event and built the participant side, and my teammate built the Supabase backend.",
    problem:
      "Data contests can feel like exams. For ACM Developers' Day we wanted teams to feel like investigators, with a case to crack and the clock running.",
    built: [
      "The screens teams use from sign-in to the final result: dashboard, case briefing, questions and submission.",
      "The data questions and the datasets behind the case.",
    ],
    decision: {
      title: "The story comes before the questions",
      summary: "Progressive evidence turns a data contest into an investigation instead of an exam.",
      text: "Teams open a case file before they see a single question. Each round adds a new set of evidence, from employee records to money transfers to emails, so the analysis always has a reason.",
    },
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    screenshot: { image: guilty, alt: "Guilty by Data case briefing for the Ashworth Affair" },
    moreScreens: [{ image: guiltyQuestion, alt: "A timed data-cleaning question with four possible answers" }],
    icon: "magnifier",
    live: "https://guilty-by-data.vercel.app",
    github: "https://github.com/awaisbegin014/Guilty-by-Data",
  },
];

export const smallerProjects = [
  {
    name: "Hybrid Load Balancer",
    summary: "Runs three load-balancing methods on the same traffic and compares the results, including a genetic algorithm.",
    team: "Team of three",
    tech: ["FastAPI", "React", "SQLite"],
    github: "https://github.com/awaisbegin014/Hybrid_Load_Balancer",
  },
  {
    name: "Investment Recommendation System",
    summary: "Suggests stocks and funds from similar investors, the assets themselves and each person's appetite for risk.",
    team: "Team of three",
    tech: ["Python", "scikit-learn", "Streamlit"],
    github: "https://github.com/awaisbegin014/Investment-Recommendation-System",
  },
  {
    name: "CodeVerse Scoreboard",
    summary: "A live scoreboard for a coding contest that follows VJudge standings and updates every screen at once.",
    team: "Team of two",
    tech: ["React", "Express", "Socket.IO"],
    github: "https://github.com/awaisbegin014/codeverse-scoreboard",
    live: "https://codeverse-scoreboard.vercel.app",
  },
];

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
