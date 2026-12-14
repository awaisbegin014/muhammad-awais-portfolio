"use client";

import { useRef, type CSSProperties } from "react";

import type { Experience } from "@/data/portfolio";
import { useWaiting } from "@/hooks/useWaiting";

import { PixelIcon } from "./PixelIcon";

const command = "git log --author=awais";

const order = (value: number) => ({ "--order": value }) as CSSProperties;

/** One square for each month in a job, like the activity squares on GitHub. */
function Months({ count, current }: { count: number; current?: boolean }) {
  return (
    <div aria-hidden="true" className="flex max-w-40 flex-wrap gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`log-month size-3.5 rounded-[3px] ${current && index === count - 1 ? "bg-accent" : "bg-deep"}`}
          style={{ "--month": index } as CSSProperties}
        />
      ))}
    </div>
  );
}

/** My jobs as the output of a Git command, newest first. The full graph is on the experience page. */
export function JobLog({ jobs }: { jobs: (Experience & { months: number })[] }) {
  const root = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(root);

  return (
    <div ref={root} data-waiting={waiting} className="panel overflow-hidden">
      <div
        aria-hidden="true"
        className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b-2 border-edge px-4 py-3 text-soft sm:px-5"
      >
        <p className="flex items-center gap-3 font-mono text-sm">
          <PixelIcon name="branch" className="size-5 text-ink max-sm:hidden" />
          <span className="log-command text-ink" style={{ "--length": command.length } as CSSProperties}>
            {command}
          </span>
        </p>
        <p className="flex items-center gap-2 text-[0.9375rem]">
          <span className="size-3.5 rounded-[3px] bg-deep" />1 month
        </p>
      </div>
      <ol className="bg-light">
        {jobs.map((job, index) => (
          <li
            key={job.organization}
            className="log-entry relative grid gap-x-8 gap-y-3 py-5 pl-11 pr-4 sm:grid-cols-[1fr_10rem] sm:pl-14 sm:pr-5"
            style={order(index)}
          >
            {index < jobs.length - 1 && (
              <span
                aria-hidden="true"
                className="log-line absolute -bottom-7 left-[1.4375rem] top-9 w-0.5 bg-deep sm:left-[1.8125rem]"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-4 top-[1.625rem] size-4 rounded-full sm:left-[1.375rem] ${
                job.current ? "git-head bg-accent" : "border-[3px] border-soft bg-light"
              }`}
            />
            <div>
              <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xl leading-7">
                {job.organization}
                {job.current && (
                  <span className="rounded-md border-2 border-accent px-1.5 font-mono text-xs font-semibold leading-5 tracking-normal text-accent">
                    HEAD, now
                  </span>
                )}
              </h3>
              <p className="text-soft">{job.role}</p>
              <p className="mt-1.5 max-w-[58ch]">{job.highlights[0]}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:block sm:space-y-2.5 sm:pt-0.5">
              <p className="text-[0.9375rem] text-soft">{job.date}</p>
              <Months count={job.months} current={job.current} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
