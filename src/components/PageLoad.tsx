"use client";

import { useEffect, useState } from "react";

type Timing = { connection: number; server: number; browser: number };

/** Reads how long this page really took to load in the visitor's browser. */
function readTiming(): Timing | null {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!entry || entry.loadEventEnd <= 0 || entry.responseStart <= 0) return null;
  const timing = {
    connection: entry.requestStart - entry.startTime,
    server: entry.responseStart - entry.requestStart,
    browser: entry.loadEventEnd - entry.responseStart,
  };
  return Object.values(timing).every((value) => value >= 0) ? timing : null;
}

const segments = [
  { key: "connection", label: "Connection", color: "bg-ink-muted" },
  { key: "server", label: "Server", color: "bg-server" },
  { key: "browser", label: "Interface", color: "bg-interface" },
] as const;

export function PageLoad() {
  const [timing, setTiming] = useState<Timing | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // loadEventEnd is only filled in after the load event has finished.
    const measure = () => {
      timer = setTimeout(() => setTiming(readTiming()), 0);
    };
    if (document.readyState === "complete") measure();
    else window.addEventListener("load", measure, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", measure);
    };
  }, []);

  const total = timing ? timing.connection + timing.server + timing.browser : 0;

  return (
    <div className="min-h-48 rounded-lg bg-surface p-5 sm:min-h-36 sm:p-6">
      <p className="text-lg font-semibold">
        {timing
          ? `This page took ${Math.round(total)} milliseconds to reach you.`
          : "This page made a request to reach you."}
      </p>
      <div aria-hidden="true" className="mt-4 flex h-3 gap-0.5 overflow-hidden rounded-sm bg-line">
        {timing &&
          segments.map((segment) => (
            <span
              key={segment.key}
              className={`min-w-1 ${segment.color}`}
              style={{ flexGrow: timing[segment.key], flexBasis: 0 }}
            />
          ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
        {timing &&
          segments.map((segment) => (
            <span key={segment.key} className="flex items-center gap-2 tabular-nums">
              <span aria-hidden="true" className={`size-2.5 rounded-sm ${segment.color}`} />
              {segment.label} {Math.round(timing[segment.key])} ms
            </span>
          ))}
        <span className="text-ink-muted">It didn&apos;t need a database. The projects below do.</span>
      </div>
    </div>
  );
}
