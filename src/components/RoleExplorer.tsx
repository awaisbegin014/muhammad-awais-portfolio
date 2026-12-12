"use client";

import { useRef, useState, type CSSProperties } from "react";

import type { Experience } from "@/data/portfolio";
import { useWaiting } from "@/hooks/useWaiting";

/** Offsets and lengths are fractions of the whole period. */
export type TimelineRole = Experience & { kind: "job" | "university"; offset: number; length: number };

type Year = { label: string; offset: number };

function barColor(role: TimelineRole, selected: boolean) {
  if (role.kind === "job") return selected ? "bg-interface" : "bg-interface-soft group-hover:bg-[#a9c2ff]";
  return selected ? "bg-ink" : "bg-line group-hover:bg-[#c3cede]";
}

export function RoleExplorer({ roles, years, initial }: { roles: TimelineRole[]; years: Year[]; initial: string }) {
  const [selected, setSelected] = useState(initial);
  const chart = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(chart);
  const role = roles.find((item) => item.organization === selected)!;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
      <div ref={chart} data-waiting={waiting} className="relative self-start pt-8">
        {years.map((year) => (
          <div
            key={year.label}
            aria-hidden="true"
            className="absolute inset-y-0 border-l border-line pl-2 text-ink-muted"
            style={{ left: `${year.offset * 100}%` }}
          >
            {year.label}
          </div>
        ))}
        <ul className="relative space-y-1.5">
          {roles.map((item, index) => {
            const isSelected = item.organization === selected;
            const labelBefore = item.offset > 0.5;
            return (
              <li key={item.organization}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(item.organization)}
                  className="group relative block h-11 w-full text-left"
                >
                  <span
                    aria-hidden="true"
                    className={`timeline-bar absolute inset-y-0 rounded-lg ${barColor(item, isSelected)}`}
                    style={
                      {
                        left: `${item.offset * 100}%`,
                        width: `${item.length * 100}%`,
                        "--order": index,
                      } as CSSProperties
                    }
                  />
                  <span
                    className={`absolute inset-y-2 flex items-center whitespace-nowrap px-3 font-semibold transition-colors ${
                      labelBefore ? "bg-white" : isSelected ? "text-white" : ""
                    }`}
                    style={
                      labelBefore ? { right: `${(1 - item.offset) * 100}%` } : { left: `${item.offset * 100}%` }
                    }
                  >
                    {item.organization}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-live="polite" className="rounded-2xl bg-sky p-6 lg:min-h-[21rem] lg:p-7">
        <div key={role.organization} className="rise">
          <h3 className="text-2xl font-bold tracking-tight">{role.organization}</h3>
          <p className="mt-1 font-medium">{role.role}</p>
          <p className="text-ink-muted">
            {role.date}
            {role.place && ` (${role.place})`}
          </p>
          <ul className="mt-4 space-y-2.5">
            {role.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
