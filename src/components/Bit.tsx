export type Mood = "idle" | "busy" | "happy" | "sad";

const eyes: Record<Mood, string> = {
  idle: "M12.5 16v4M19.5 16v4",
  busy: "M10.5 18h4M17.5 18h4",
  happy: "M10 19.5q2.5-4 5 0M17 19.5q2.5-4 5 0",
  sad: "M10 16.5q2.5 4 5 0M17 16.5q2.5 4 5 0",
};

/** The site's mark, matching icon.svg. Its eyes can show how something went. */
export function Bit({ mood = "idle", className = "size-9" }: { mood?: Mood; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 30"
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M16 8V4" />
      <circle cx="16" cy="3.5" r="2.5" fill="var(--color-accent)" stroke="none" />
      <rect x="3" y="8" width="26" height="20" rx="5" fill="var(--color-card)" />
      <rect x="7" y="12" width="18" height="12" rx="2.5" fill="var(--color-ink)" stroke="none" />
      <path d={eyes[mood]} stroke="var(--color-light)" />
    </svg>
  );
}
