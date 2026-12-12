export const topics = ["work", "projects", "studies"] as const;

export type Topic = (typeof topics)[number];

export const questions: Record<Topic, string> = {
  work: "Where do you work?",
  projects: "What have you built?",
  studies: "What are you studying?",
};

export const answers: Record<Topic, string> = {
  work: "Yellow Solutions in Karachi, full-time since July 2026. I built the company's internal CRM.",
  projects:
    "Five client websites, a truck-tracking system for several companies, a contest platform and a job-search workspace.",
  studies: "Computer Science at FAST-NUCES in Karachi. I graduate in 2027.",
};

export function isTopic(value: string | null): value is Topic {
  return topics.some((topic) => topic === value);
}
