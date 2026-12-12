"use client";

import { useRef, useState, type CSSProperties } from "react";

import type { Experience } from "@/data/portfolio";
import { useWaiting } from "@/hooks/useWaiting";

/** Offsets and lengths are fractions of the whole period. */
export type TimelineRole = Experience & { offset: number; length: number };

type Tick = { label: string; offset: number };

export function RoleExplorer({ roles, ticks }: { roles: TimelineRole[]; ticks: Tick[] }) {
  const [selected, setSelected] = useState(0);
  const chart = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(chart);
  const role = roles[selected];

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
      <div ref={chart} data-waiting={waiting} className="flex flex-col">
        <ul className="flex flex-1 flex-col gap-2">
          {roles.map((item, index) => (
            <li key={item.organization} className="flex-1">
              <button
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={`group flex h-full w-full flex-col justify-center rounded-xl px-4 py-4 text-left transition-colors duration-300 ${
                  selected === index ? "bg-sky" : "hover:bg-sky/60"
                }`}
              >
                <span className="text-xl font-bold">{item.organization}</span>
                <span className="text-ink-muted">{item.role}</span>
                <span aria-hidden="true" className="relative mt-3 block h-3 w-full rounded-full bg-line">
                  <span
                    className={`timeline-bar absolute inset-y-0 rounded-full ${
                      selected === index ? "bg-interface" : "bg-[#a9c2ff] group-hover:bg-[#86a8ff]"
                    }`}
                    style={
                      {
                        left: `${item.offset * 100}%`,
                        width: `${item.length * 100}%`,
                        "--order": index,
                      } as CSSProperties
                    }
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="relative mx-4 mt-2 h-6 text-[0.9375rem] text-ink-muted">
          {ticks.map((tick) => (
            <span key={tick.label} className="absolute" style={{ left: `${tick.offset * 100}%` }}>
              {tick.label}
            </span>
          ))}
        </div>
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
