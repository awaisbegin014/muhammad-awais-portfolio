"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import type { Experience } from "@/data/portfolio";
import { useWaiting } from "@/hooks/useWaiting";

type Lane = "main" | "first" | "second";

const at = (lane: Lane) => `var(--${lane})`;

/** A straight piece of a branch. It overlaps the next row slightly to avoid hairline gaps. */
function Line({ lane, color, from = "-0.5px", to = "-0.5px" }: { lane: Lane; color: string; from?: string; to?: string }) {
  return (
    <span
      className={`absolute w-[3px] -translate-x-1/2 ${color}`}
      style={{ left: at(lane), top: from, bottom: to }}
    />
  );
}

/** A curve joining a branch to the main line, opening upwards or downwards. */
function Curve({ lane, color, direction }: { lane: Lane; color: string; direction: "merge" | "split" }) {
  return (
    <svg
      className={`absolute inset-y-0 h-full overflow-visible ${color}`}
      style={{ left: at("main"), width: `calc(${at(lane)} - ${at("main")})` }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d={direction === "merge" ? "M 0 0 C 0 60, 100 40, 100 100" : "M 100 0 C 100 60, 0 40, 0 100"}
        stroke="currentColor"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Dot({ lane, className }: { lane: Lane; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${className}`}
      style={{ left: at(lane), top: "0.95rem" }}
    />
  );
}

function Row({ lanes, children, order }: { lanes: ReactNode; children?: ReactNode; order: number }) {
  return (
    <div className="relative pl-[var(--gutter)]" style={{ "--from-bottom": order } as CSSProperties}>
      <div aria-hidden="true" className="git-lanes absolute inset-y-0 left-0 w-[var(--gutter)]">
        {lanes}
      </div>
      <div className="git-entry">{children}</div>
    </div>
  );
}

type Branch = { lane: Lane; line: string; text: string; dot: string };

const branches: Branch[] = [
  { lane: "first", line: "bg-sky-line", text: "text-sky-line", dot: "border-sky-line" },
  { lane: "second", line: "bg-sage-line", text: "text-sage-line", dot: "border-sage-line" },
  { lane: "first", line: "bg-butter-line", text: "text-butter-line", dot: "border-butter-line" },
];

function Job({ job, branch }: { job: Experience; branch: Branch }) {
  return (
    <div className="relative">
      <Dot
        lane={branch.lane}
        className={`size-4 ${branch.line} ${job.current ? "git-head" : ""}`}
      />
      <div className="pl-[var(--gutter)]">
        <h3 className="text-xl font-bold leading-[1.9rem]">{job.organization}</h3>
        <p className="text-ink-muted">
          {job.role}, {job.date}
          {job.place && ` (${job.place})`}
        </p>
      </div>
      <ul className="mt-2">
        {job.highlights.map((highlight) => (
          <li key={highlight} className="relative py-1 pl-[var(--gutter)]">
            <span
              aria-hidden="true"
              className={`absolute top-[1.1rem] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white ${branch.dot}`}
              style={{ left: at(branch.lane) }}
            />
            {highlight}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * My experience as a commit history, newest first. The main line is my degree
 * and each job is a branch. Auton8 ran while I was already at Yellow Solutions,
 * so its branch sits beside that one.
 */
export function GitGraph({ jobs, degree }: { jobs: [Experience, Experience, Experience]; degree: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(root, 0.2);
  const [yellow, auton8, boxtech] = branches;
  const main = <Line lane="main" color="bg-lilac-line" />;

  // Entries sit on top of the lanes, so each one cancels the row's own padding.
  const entry = (job: Experience, branch: Branch) => (
    <div className="-ml-[var(--gutter)] pb-2">
      <Job job={job} branch={branch} />
    </div>
  );

  return (
    <div ref={root} data-waiting={waiting} className="git-graph">
      <Row order={8} lanes={<>{main}<Line lane="first" color={yellow.line} from="0.95rem" /></>}>
        {entry(jobs[0], yellow)}
      </Row>
      <Row order={7} lanes={<>{main}<Line lane="first" color={yellow.line} /><Curve lane="second" color={auton8.text} direction="merge" /></>}>
        <div className="h-12" />
      </Row>
      <Row order={6} lanes={<>{main}<Line lane="first" color={yellow.line} /><Line lane="second" color={auton8.line} /></>}>
        {entry(jobs[1], auton8)}
      </Row>
      <Row order={5} lanes={<>{main}<Line lane="first" color={yellow.line} /><Curve lane="second" color={auton8.text} direction="split" /></>}>
        <div className="h-12" />
      </Row>
      <Row order={4} lanes={<>{main}<Curve lane="first" color={yellow.text} direction="split" /></>}>
        <div className="h-12" />
      </Row>
      <Row order={3} lanes={<>{main}<Curve lane="first" color={boxtech.text} direction="merge" /></>}>
        <div className="h-12" />
      </Row>
      <Row order={2} lanes={<>{main}<Line lane="first" color={boxtech.line} /></>}>
        {entry(jobs[2], boxtech)}
      </Row>
      <Row order={1} lanes={<>{main}<Curve lane="first" color={boxtech.text} direction="split" /></>}>
        <div className="h-12" />
      </Row>
      <Row order={0} lanes={<Line lane="main" color="bg-lilac-line" to="calc(100% - 0.95rem)" />}>
        <div className="relative -ml-[var(--gutter)] pl-[var(--gutter)]">
          <Dot lane="main" className="size-4 bg-lilac-line" />
          {degree}
        </div>
      </Row>
    </div>
  );
}
