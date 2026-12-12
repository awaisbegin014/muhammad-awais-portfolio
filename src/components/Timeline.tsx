"use client";

import { useRef } from "react";

import { useWaiting } from "@/hooks/useWaiting";

export type TimelineItem = { name: string; kind: "job" | "university"; offset: number; length: number };

/** Draws each role as a bar, in the order they started. Offsets are fractions of the whole period. */
export function Timeline({ items, years }: { items: TimelineItem[]; years: { label: string; offset: number }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(root);

  return (
    <div ref={root} aria-hidden="true" data-waiting={waiting} className="relative pt-9">
      {years.map((year) => (
        <div
          key={year.label}
          className="absolute inset-y-0 border-l border-line-strong pl-2 text-ink-muted"
          style={{ left: `${year.offset * 100}%` }}
        >
          {year.label}
        </div>
      ))}
      <ul className="relative space-y-3">
        {items.map((item, index) => {
          const alignRight = item.offset > 0.5;
          return (
            <li key={item.name} className="relative h-12">
              <div
                className={`timeline-bar absolute inset-y-0 rounded-md ${
                  item.kind === "job" ? "bg-accent" : "bg-line-strong"
                }`}
                style={{
                  left: `${item.offset * 100}%`,
                  width: `${item.length * 100}%`,
                  transitionDelay: `${index * 110}ms`,
                }}
              />
              <p
                className={`absolute inset-y-2.5 flex items-center whitespace-nowrap px-3 font-semibold ${alignRight ? "bg-surface" : ""}`}
                style={alignRight ? { right: `${(1 - item.offset) * 100}%` } : { left: `${item.offset * 100}%` }}
              >
                {item.name}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
