import type { IconName } from "@/components/PixelIcon";

export type Experience = {
  role: string;
  organization: string;
  place?: string;
  date: string;
  /** First and last month as "2026-04". The last month is left out while I still work there. */
  from: string;
  to?: string;
  /** True while I still work there. */
  current?: boolean;
  highlights: string[];
};

export type SkillGroup = {
  title: string;
  icon: IconName;
  skills: string[];
};

export type FocusArea = {
  title: string;
  icon: IconName;
  description: string;
};

export const siteUrl = "https://www.awaisshaikh.com";

export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Muhammad Awais — full-stack products, applied AI and computer vision research",
};

export const owner = {
  name: "Muhammad Awais",
  email: "awaisshaikhcs786@gmail.com",
  phone: "+92 327 2726270",
  phoneHref: "tel:+923272726270",
  linkedin: "https://www.linkedin.com/in/muhammad-awais14",
  github: "https://github.com/awaisbegin014",
};

export const navItems: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "computer" },
  { label: "Projects", href: "/projects", icon: "package" },
  { label: "Experience", href: "/experience", icon: "branch" },
  { label: "About", href: "/about", icon: "person" },
  { label: "Contact", href: "/contact", icon: "mail" },
];

export const jobs: Experience[] = [
  {
    role: "Full-stack developer",
    organization: "Yellow Solutions",
    date: "Jul 2026 to present",
    from: "2026-07",
    current: true,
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
    from: "2026-08",
    to: "2026-09",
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
    from: "2026-04",
    to: "2026-06",
    highlights: [
      "Developed a truck-tracking system used by several client organizations, with each one's data kept separate.",
      "Designed the PostgreSQL schemas and REST APIs for fleet tracking and reporting.",
      "Built the backend for an AI chatbot, including conversation management, message storage and API integrations.",
    ],
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Product engineering",
    icon: "window",
    description: "Interfaces, APIs, data models and deployments designed as one dependable product.",
  },
  {
    title: "Applied AI",
    icon: "chart",
    description: "AI features built around a useful workflow, with deterministic rules where consistency matters.",
  },
  {
    title: "Computer vision research",
    icon: "magnifier",
    description: "Current research work grounded in experiments, evaluation and clear technical communication.",
  },
];

/** Months in a job, counting the first and the last. A current job is counted up to the latest build. */
export function monthsIn({ from, to = new Date().toISOString().slice(0, 7) }: Pick<Experience, "from" | "to">) {
  const index = (month: string) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5, 7));
  return index(to) - index(from) + 1;
}

export const skillGroups: SkillGroup[] = [
  { title: "Product engineering", icon: "window", skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend systems", icon: "server", skills: ["Node.js", "Express", "Django REST Framework", "ASP.NET Core"] },
  { title: "Data and delivery", icon: "database", skills: ["PostgreSQL", "SQL Server", "MongoDB", "Redis", "Docker", "GitHub Actions", "Linux"] },
  {
    title: "AI and research",
    icon: "magnifier",
    skills: ["Python", "Pandas", "scikit-learn", "recommender systems", "deep learning", "LLM fine-tuning", "computer vision"],
  },
  { title: "Languages", icon: "computer", skills: ["JavaScript", "TypeScript", "Python", "C#", "SQL", "C", "C++"] },
  { title: "Platforms", icon: "package", skills: ["Git", "Vercel", "Render", "Supabase", "MySQL", "WordPress"] },
];

export const education = [
  {
    title: "BS Computer Science",
    place: "FAST-NUCES, Karachi",
    detail: "2023 to 2027 (expected), CGPA 3.12 of 4.00",
  },
  {
    title: "Intermediate and Matriculation",
    place: "Cadet College Petaro",
    detail: "2018 to 2022, 90% and 84%",
  },
];

export const community = [
  { title: "Guilty by Data", role: "Head", detail: "Ran a data contest with students from several universities." },
  { title: "CodeSprint", role: "Co-head", detail: "Co-led the platform for a university coding competition." },
  { title: "GitHub Society", role: "Head of workshops", detail: "Teach Git, GitHub and Copilot in hands-on sessions." },
];

export const awards = [
  "Runner-up in my batch, Coder Cup",
  "Runner-up, Vibe Coding Competition",
  "Best Reader, Cadet College Petaro",
];
