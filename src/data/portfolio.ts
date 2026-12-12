import type { StaticImageData } from "next/image";

import applywiseScreenshot from "../../public/projects/applywise.png";
import forkedScreenshot from "../../public/projects/forked.png";
import guiltyScreenshot from "../../public/projects/guilty.png";
import { applywiseTrace, forkedTrace, guiltyTrace, type Layer, type Trace } from "./traces";

export type Experience = {
  role: string;
  organization: string;
  place?: string;
  date: string;
  /** First and last month, as "2026-07". Leave out `end` for current roles. */
  start: string;
  end?: string;
  highlights: string[];
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  tech: string[];
  screenshot: StaticImageData;
  screenshotAlt: string;
  /** Backdrop for the screenshot, taken from the project itself. */
  color: string;
  trace: Trace;
  live?: string;
  github: string;
};

export type SkillGroup = {
  title: string;
  layer?: Layer;
  skills: string[];
};

export const siteUrl = "https://muhammad-awais-dev.vercel.app";

export const owner = {
  name: "Muhammad Awais",
  email: "awaisshaikhcs786@gmail.com",
  phone: "+92 327 2726270",
  phoneHref: "tel:+923272726270",
  linkedin: "https://www.linkedin.com/in/muhammad-awais14",
  github: "https://github.com/awaisbegin014",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    slug: "forked",
    name: "FORKED NUCES",
    summary:
      "A place for FAST-NUCES students to publish projects, raise issues and find people to help finish them.",
    role: "I built the platform end to end.",
    tech: ["Next.js", "Django REST Framework", "PostgreSQL", "Redis", "Docker"],
    screenshot: forkedScreenshot,
    screenshotAlt: "FORKED NUCES home page with an example project and its open issues",
    color: "#2a1670",
    trace: forkedTrace,
    live: "https://forked-nuces.vercel.app",
    github: "https://github.com/awaisbegin014/FORKED-NUCES",
  },
  {
    slug: "applywise",
    name: "ApplyWise",
    summary:
      "A private workspace for a job search. It keeps applications, résumé versions, interviews and reminders in one account.",
    role: "I built the whole product, including the résumé scoring and the PDF résumé builder.",
    tech: ["ASP.NET Core MVC", "C#", "Entity Framework Core", "SQL Server", "Bootstrap"],
    screenshot: applywiseScreenshot,
    screenshotAlt: "ApplyWise job tracker page",
    color: "#2563eb",
    trace: applywiseTrace,
    live: "https://applywise.runasp.net",
    github: "https://github.com/awaisbegin014/ApplyWise",
  },
  {
    slug: "guilty",
    name: "Guilty by Data",
    summary:
      "The platform behind a data-investigation contest at ACM Developers' Day, with timed rounds and a live leaderboard.",
    role: "I led the event, built the platform and wrote the data questions.",
    tech: ["React", "TypeScript", "Supabase", "Vercel Functions"],
    screenshot: guiltyScreenshot,
    screenshotAlt: "Guilty by Data leaderboard showing team scores for three rounds",
    color: "#4a7c9f",
    trace: guiltyTrace,
    live: "https://guilty-by-data.vercel.app",
    github: "https://github.com/awaisbegin014/Guilty-by-Data",
  },
];

export const otherProject = {
  name: "Investment Recommendation System",
  summary:
    "Suggests stocks and funds by combining collaborative filtering, content-based filtering and each person's risk profile. Built with Python, scikit-learn and Streamlit.",
  github: "https://github.com/awaisbegin014/Investment-Recommendation-System",
};

export const jobs: Experience[] = [
  {
    role: "Full-stack developer",
    organization: "Yellow Solutions",
    date: "Jul 2026 to present",
    start: "2026-07",
    highlights: [
      "Built an internal CRM end to end for project management and data tracking.",
      "Delivered five full-stack client websites, with five more client projects in progress.",
      "Maintained Yellow Tools, Yellow Agency and yellowsolutions.pk, and contributed to a learning management system.",
    ],
  },
  {
    role: "Developer intern",
    organization: "Auton8",
    place: "Remote",
    date: "Aug to Sep 2026",
    start: "2026-08",
    end: "2026-09",
    highlights: [
      "Worked on an internal tool that records a user's steps and saves them for automated testing.",
      "Built reusable Next.js components, and Node.js and Express APIs that store the recordings in MongoDB.",
    ],
  },
  {
    role: "Full-stack developer, contract",
    organization: "BoxTech",
    place: "Dubai, remote",
    date: "Apr to Jun 2026",
    start: "2026-04",
    end: "2026-06",
    highlights: [
      "Developed a truck-tracking system used by several client organizations, with each one's data kept separate.",
      "Designed the PostgreSQL schemas and REST APIs for fleet tracking and reporting.",
      "Built the backend for an AI chatbot, including conversation management, message storage and API integrations.",
    ],
  },
];

export const universityRoles: Experience[] = [
  {
    role: "Head",
    organization: "Guilty by Data",
    date: "Jan to Jun 2026",
    start: "2026-01",
    end: "2026-06",
    highlights: ["Led a data-investigation contest with students from several universities."],
  },
  {
    role: "Co-head",
    organization: "CodeSprint",
    date: "Mar 2025 to Jan 2026",
    start: "2025-03",
    end: "2026-01",
    highlights: ["Co-led the platform for a coding competition, covering registration, problems and a live scoreboard."],
  },
  {
    role: "Head of workshops",
    organization: "GitHub Society",
    date: "Aug 2024 to present",
    start: "2024-08",
    highlights: ["Lead hands-on workshops on Git, GitHub workflows and GitHub Copilot."],
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Interface", layer: "interface", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { title: "Server", layer: "server", skills: ["Node.js", "Express", "Django REST Framework", "ASP.NET Core"] },
  { title: "Data", layer: "data", skills: ["PostgreSQL", "SQL Server", "MongoDB", "MySQL", "Redis", "Supabase"] },
  {
    title: "Machine learning",
    skills: ["Pandas", "scikit-learn", "recommender systems", "deep learning", "LLM fine-tuning"],
  },
  { title: "Languages", skills: ["JavaScript", "TypeScript", "Python", "C#", "C", "C++", "SQL"] },
  { title: "Tools", skills: ["Git", "GitHub Actions", "Docker", "Linux", "Vercel", "Render", "WordPress"] },
];

export const education = [
  {
    title: "BS Computer Science",
    place: "FAST-NUCES, Karachi",
    detail: "2023 to 2027 (expected), CGPA 3.12 of 4.00",
  },
  { title: "Intermediate", place: "Cadet College Petaro", detail: "2020 to 2022, 90%" },
  { title: "Matriculation", place: "Cadet College Petaro", detail: "2018 to 2020, 84%" },
];

export const awards = [
  { title: "Coder Cup, batch runner-up", place: "FAST-NUCES" },
  { title: "Vibe Coding Competition, runner-up", place: "FAST-NUCES" },
  { title: "Best Reader", place: "Cadet College Petaro" },
];
