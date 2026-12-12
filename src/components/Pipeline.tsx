"use client";

import { useState, type CSSProperties } from "react";

import { BitFigure } from "./Bit";

const labels = ["APPLYWISE", "PSX", "FORKED", "GUILTY"];
const SPACING = 230;

const notes = [
  "Hi, I'm Bit. I run this pipeline. Every box on the belt is a real project.",
  "Boxes arrive as plain outlines. They get built, then tested, then they go live.",
  "There's no animation library here. I'm just SVG and some CSS.",
  "Open any project to follow one real request through its code.",
];

type Stage = "draft" | "built" | "tested";

/** The boxes on the belt. The same row is drawn once per stage and clipped, so boxes change as they pass a machine. */
function Boxes({ stage }: { stage: Stage }) {
  return (
    <g clipPath={`url(#stage-${stage})`}>
      <g className="belt-boxes">
        {Array.from({ length: 12 }, (_, index) => {
          const label = labels[index % labels.length];
          return (
            <g key={index} transform={`translate(${index * SPACING} 184)`}>
              <rect
                width="128"
                height="64"
                rx="5"
                fill={stage === "draft" ? "none" : "var(--color-card)"}
                stroke={stage === "draft" ? "var(--color-soft)" : "var(--color-ink)"}
                strokeWidth="3"
                strokeDasharray={stage === "draft" ? "7 7" : undefined}
              />
              {stage !== "draft" && (
                <>
                  <path d="M56 1.5h16v17H56z" fill="var(--color-deep)" />
                  <text x="64" y="44" textAnchor="middle" className="fill-ink font-mono text-[16px] font-bold">
                    {label}
                  </text>
                </>
              )}
              {stage === "tested" && (
                <g transform="translate(112 4)">
                  <circle r="14" fill="var(--color-accent)" stroke="var(--color-light)" strokeWidth="3" />
                  <path d="M-6 0l4 5 8-9" fill="none" stroke="var(--color-light)" strokeWidth="3.5" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
}

function Machine({ x, name }: { x: number; name: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M26 112V92h20v20" fill="var(--color-deep)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect y="112" width="100" height="140" rx="8" fill="var(--color-light)" stroke="var(--color-ink)" strokeWidth="3" />
      <rect x="10" y="124" width="80" height="30" rx="4" fill="var(--color-ink)" />
      <text x="50" y="145" textAnchor="middle" className="fill-light font-mono text-[16px] font-bold">
        {name}
      </text>
      <circle className="lamp" cx="20" cy="172" r="6" fill="var(--color-accent)" />
      <path d="M36 172h54M12 192h78M12 206h78M12 220h78M12 234h78" stroke="var(--color-edge)" strokeWidth="4" />
    </g>
  );
}

export function Pipeline() {
  const [note, setNote] = useState(0);

  return (
    <div className="panel overflow-hidden">
      <svg
        viewBox="0 0 1000 330"
        role="img"
        aria-label="A build pipeline. Boxes leave a computer, pass through build and test machines, and go live."
        className="block min-h-52 w-full bg-light"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <clipPath id="stage-draft">
            <rect x="150" y="150" width="200" height="110" />
          </clipPath>
          <clipPath id="stage-built">
            <rect x="350" y="150" width="310" height="110" />
          </clipPath>
          <clipPath id="stage-tested">
            <rect x="660" y="150" width="270" height="110" />
          </clipPath>
        </defs>

        <path d="M0 302h1000v28H0z" fill="var(--color-card)" />
        <path d="M470 302v-46h130v46" fill="var(--color-card)" stroke="var(--color-edge)" strokeWidth="3" />
        <g transform="translate(464 60) scale(1.15)">
          <BitFigure />
        </g>

        <g stroke="var(--color-soft)" strokeWidth="7">
          <path d="M230 278v26M440 278v26M610 278v26M820 278v26" />
        </g>
        <Boxes stage="draft" />
        <Boxes stage="built" />
        <Boxes stage="tested" />
        <rect x="120" y="250" width="790" height="28" rx="14" fill="var(--color-ink)" />
        <path className="belt-marks" d="M136 264h758" stroke="var(--color-soft)" strokeWidth="6" strokeDasharray="14 26" />

        <Machine x={300} name="BUILD" />
        <Machine x={612} name="TEST" />

        {/* The computer the code comes from. */}
        <g stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round">
          <path d="M84 246h40v34H84zM54 280h100v22H54z" fill="var(--color-deep)" />
          <rect x="16" y="110" width="176" height="138" rx="10" fill="var(--color-light)" />
          <rect x="30" y="124" width="148" height="104" rx="5" fill="var(--color-ink)" />
        </g>
        <g fill="none" strokeWidth="6" strokeLinecap="round">
          {[
            [46, 144, 34, "accent"],
            [92, 144, 52, "deep"],
            [60, 162, 70, "light"],
            [60, 180, 46, "deep"],
            [118, 180, 34, "light"],
            [46, 198, 24, "accent"],
          ].map(([x, y, length, color], index) => (
            <path
              key={index}
              className="typing"
              style={{ animationDelay: `${index * 0.28}s` } as CSSProperties}
              d={`M${x} ${y}h${length}`}
              stroke={`var(--color-${color})`}
            />
          ))}
        </g>

        {/* Where finished work goes live. */}
        <g stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round">
          <rect x="858" y="104" width="130" height="148" rx="8" fill="var(--color-light)" />
          <path d="M858 130h130" />
          <circle cx="874" cy="117" r="4" fill="var(--color-accent)" stroke="none" />
          <circle cx="888" cy="117" r="4" fill="var(--color-deep)" stroke="none" />
          <g fill="none" strokeWidth="2.5">
            <circle cx="923" cy="176" r="27" fill="var(--color-card)" />
            <ellipse cx="923" cy="176" rx="11" ry="27" />
            <path d="M896 176h54M900 162h46M900 190h46" />
          </g>
        </g>
        <text x="923" y="234" textAnchor="middle" className="fill-ink font-mono text-[16px] font-bold">
          LIVE
        </text>
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-2 border-edge px-5 py-3.5">
        <p aria-live="polite" className="min-h-[1.6em] flex-1 basis-72">
          <span className="font-semibold">Bit:</span> {notes[note]}
        </p>
        <button type="button" onClick={() => setNote((note + 1) % notes.length)} className="button-quiet">
          Tell me more
        </button>
      </div>
    </div>
  );
}
