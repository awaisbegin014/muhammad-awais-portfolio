"use client";

import { Fragment, useRef, useState } from "react";

import { layers, type Layer, type Trace } from "@/data/traces";
import { prefersReducedMotion, useScrollFrame } from "@/hooks/useScrollFrame";

const brightText: Record<Layer, string> = {
  interface: "text-interface-bright",
  server: "text-server-bright",
  data: "text-data-bright",
};

const brightBorder: Record<Layer, string> = {
  interface: "border-interface-bright",
  server: "border-server-bright",
  data: "border-data-bright",
};

const laneStart = ["lg:col-start-1", "lg:col-start-2", "lg:col-start-3"];
const CORNER = 14;

type Box = { left: number; right: number; top: number; bottom: number; x: number; y: number };
type Line = { path: string; from: number; to: number };

function laneIndex(layer: Layer) {
  return layers.findIndex((item) => item.id === layer);
}

/** Runs from the middle of one card, which hides the start, to the top of the next. */
function connect(a: Box, b: Box): Line {
  const line = { from: a.y, to: b.top };
  if (Math.abs(a.x - b.x) < 1) return { ...line, path: `M ${a.x} ${a.y} V ${b.top}` };
  const turn = b.top - 36;
  const side = b.x > a.x ? 1 : -1;
  return {
    ...line,
    path: `M ${a.x} ${a.y} V ${turn} H ${b.x - side * CORNER} Q ${b.x} ${turn} ${b.x} ${turn + CORNER} V ${b.top}`,
  };
}

/** A file name and line number that can wrap after an underscore instead of mid-word. */
function CodeReference({ label }: { label: string }) {
  return label.split(/(?<=_)|(?=:)/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

export function RequestTrace({ trace }: { trace: Trace }) {
  const board = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const light = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  // Everything counts as reached until the page has been measured.
  const [reached, setReached] = useState(trace.steps.length - 1);

  useScrollFrame(() => {
    if (!board.current) return;
    const origin = board.current.getBoundingClientRect();
    const boxes = cards.current.map((card) => {
      const box = card!.getBoundingClientRect();
      const left = Math.round(box.left - origin.left);
      const right = Math.round(box.right - origin.left);
      const top = Math.round(box.top - origin.top);
      const bottom = Math.round(box.bottom - origin.top);
      return { left, right, top, bottom, x: (left + right) / 2, y: (top + bottom) / 2 };
    });
    const next = boxes.slice(1).map((box, index) => connect(boxes[index], box));
    if (next.some((line, index) => line.path !== lines[index]?.path)) setLines(next);

    // The request keeps pace with a line two thirds of the way down the screen.
    const still = prefersReducedMotion();
    const position = still ? Infinity : window.innerHeight * 0.66 - origin.top;
    let last = position >= boxes[0].top ? 0 : -1;
    let spot: DOMPoint | null = null;
    next.forEach((line, index) => {
      const path = paths.current[index];
      const progress = Math.min(Math.max((position - line.from) / (line.to - line.from), 0), 1);
      if (path) {
        path.style.strokeDasharray = "1";
        path.style.strokeDashoffset = String(1 - progress);
        if (progress > 0 && progress < 1) spot = path.getPointAtLength(path.getTotalLength() * progress);
      }
      if (progress === 1) last = index + 1;
    });
    setReached(last);

    if (light.current) {
      light.current.style.opacity = spot ? "1" : "0";
      if (spot) light.current.style.transform = `translate(${(spot as DOMPoint).x}px, ${(spot as DOMPoint).y}px)`;
    }
  });

  return (
    <div className="rounded-2xl bg-navy-950 p-4 text-white sm:p-8">
      <h4 className="px-1 text-2xl font-semibold lg:px-3">{trace.action}</h4>
      <div ref={board} className="relative mt-5 lg:pb-5">
        <div aria-hidden="true" className="absolute inset-0 hidden grid-cols-3 gap-3 lg:grid">
          {layers.map((layer) => (
            <div key={layer.id} className="rounded-xl bg-navy-900" />
          ))}
        </div>
        <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" fill="none" strokeWidth="3">
          {lines.map((line, index) => (
            <Fragment key={index}>
              <path d={line.path} className="stroke-navy-700" />
              <path
                ref={(element) => {
                  paths.current[index] = element;
                }}
                d={line.path}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                stroke="currentColor"
                className={brightText[trace.steps[index + 1].layer]}
              />
            </Fragment>
          ))}
        </svg>
        <span
          ref={light}
          aria-hidden="true"
          className="absolute left-0 top-0 -ml-2 -mt-2 size-4 rounded-full bg-white opacity-0 shadow-[0_0_24px_6px_rgb(255_255_255/0.45)]"
        />

        <div aria-hidden="true" className="relative hidden grid-cols-3 gap-3 lg:grid">
          {layers.map((layer) => (
            <p key={layer.id} className={`px-5 pb-3 pt-4 text-lg font-semibold ${brightText[layer.id]}`}>
              {layer.label}
            </p>
          ))}
        </div>

        <ol className="relative">
          {trace.steps.map((step, index) => {
            const lane = laneIndex(step.layer);
            const previous = trace.steps[index - 1];
            const changesLane = previous && previous.layer !== step.layer;
            const isReached = index <= reached;
            return (
              <li
                key={step.title}
                className={`pointer-events-none grid lg:grid-cols-3 lg:gap-3 ${
                  previous ? (changesLane ? "mt-8 lg:-mt-12" : "mt-8") : ""
                }`}
              >
                <div className={`pointer-events-auto lg:px-4 ${laneStart[lane]}`}>
                  <div
                    ref={(element) => {
                      cards.current[index] = element;
                    }}
                    data-reached={isReached}
                    className={`trace-step rounded-lg border p-4 ${
                      isReached ? `bg-navy-800 ${brightBorder[step.layer]}` : "border-navy-700 bg-navy-900"
                    }`}
                  >
                    <p className={`font-semibold lg:sr-only ${brightText[step.layer]}`}>{layers[lane].label}</p>
                    <h5 className="text-lg font-semibold leading-snug">{step.title}</h5>
                    <p className="mt-1.5 text-mist">{step.detail}</p>
                    <a
                      href={step.source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-light mt-2 inline-block break-words font-mono text-sm"
                    >
                      <CodeReference label={step.source.label} />
                      <span className="sr-only">, view the code on GitHub</span>
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
