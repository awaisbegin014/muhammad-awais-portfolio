"use client";

import { Fragment, useEffect, useState } from "react";

import { layers, type Layer, type Trace } from "@/data/traces";

const STEP_DURATION = 1700;

const textColor: Record<Layer, string> = {
  interface: "text-interface",
  server: "text-server",
  data: "text-data",
};

const laneTint: Record<Layer, string> = {
  interface: "bg-interface-tint",
  server: "bg-server-tint",
  data: "bg-data-tint",
};

const laneStart = ["lg:col-start-1", "lg:col-start-2", "lg:col-start-3"];

function laneIndex(layer: Layer) {
  return layers.findIndex((item) => item.id === layer);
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

/**
 * The line that carries the request into the next step. When the lane changes,
 * the line leaves from the side of the previous card, which sits above it.
 */
function Connector({ from, to, active }: { from: Layer; to: Layer; active: boolean }) {
  const start = laneIndex(from);
  const end = laneIndex(to);
  const first = Math.min(start, end);
  const span = Math.abs(end - start) + 1;
  const center = (lane: number) => ((lane - first + 0.5) / span) * 100;

  return (
    <div aria-hidden="true" className="col-span-full lg:grid lg:grid-cols-3">
      <span className="ml-8 block h-7 w-0.5 bg-line-strong lg:hidden" />
      <div
        className={`relative hidden lg:block ${start === end ? "h-7" : "h-14"}`}
        style={{ gridColumn: `${first + 1} / span ${span}` }}
      >
        <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d={`M ${center(start)} 0 H ${center(end)} V 100`}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className={`stroke-2 transition-colors duration-300 ${active ? "stroke-ink" : "stroke-line-strong"}`}
          />
        </svg>
        {active && (
          <span
            className="request-dot"
            style={{ "--from": `${center(start)}%`, "--to": `${center(end)}%` } as React.CSSProperties}
          />
        )}
      </div>
    </div>
  );
}

export function RequestTrace({ trace, projectName }: { trace: Trace; projectName: string }) {
  const [current, setCurrent] = useState<number | null>(null);
  const playing = current !== null;

  useEffect(() => {
    if (current === null) return;
    const timer = setTimeout(
      () => setCurrent(current + 1 < trace.steps.length ? current + 1 : null),
      STEP_DURATION,
    );
    return () => clearTimeout(timer);
  }, [current, trace.steps.length]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h4 className="text-xl font-semibold">{trace.action}</h4>
        <button
          type="button"
          onClick={() => setCurrent(playing ? null : 0)}
          className="min-w-24 rounded-md bg-ink px-4 py-2.5 font-medium text-white hover:bg-ink-soft"
        >
          {playing ? "Stop" : "Play"}
          <span className="sr-only"> the {projectName} walkthrough</span>
        </button>
      </div>

      <div className="relative mt-5 lg:pb-4">
        <div aria-hidden="true" className="absolute inset-0 hidden grid-cols-3 lg:grid">
          {layers.map((layer) => (
            <div key={layer.id} className={`mx-1 rounded-lg ${laneTint[layer.id]}`} />
          ))}
        </div>
        <div aria-hidden="true" className="relative hidden grid-cols-3 lg:grid">
          {layers.map((layer) => (
            <p key={layer.id} className={`px-5 pb-3 pt-4 font-semibold ${textColor[layer.id]}`}>
              {layer.label}
            </p>
          ))}
        </div>

        <ol className="relative">
          {trace.steps.map((step, index) => {
            const previous = trace.steps[index - 1];
            const lane = laneIndex(step.layer);
            const isCurrent = current === index;
            const isWaiting = current !== null && index > current;
            return (
              <li
                key={step.title}
                // Earlier steps sit on top so each line starts behind the card it leaves.
                style={{ zIndex: trace.steps.length - index }}
                className={`pointer-events-none relative grid lg:grid-cols-3 ${
                  previous && previous.layer !== step.layer ? "lg:-mt-24" : ""
                }`}
              >
                {previous && <Connector from={previous.layer} to={step.layer} active={isCurrent} />}
                <div className={`pointer-events-auto lg:px-5 ${laneStart[lane]}`}>
                  <div
                    className={`rounded-lg p-4 transition-shadow duration-300 lg:bg-white ${laneTint[step.layer]} ${textColor[step.layer]} ${
                      isCurrent ? "ring-2 ring-current" : "ring-1 ring-line"
                    }`}
                  >
                    <div className={`transition-opacity duration-300 ${isWaiting ? "opacity-40" : ""}`}>
                      <p className="font-semibold lg:sr-only">{layers[lane].label}</p>
                      <h5 className="font-semibold text-ink">{step.title}</h5>
                      <p className="mt-1 text-ink-muted">{step.detail}</p>
                      <a
                        href={step.source.href}
                        target="_blank"
                        rel="noreferrer"
                        className="link mt-2 inline-block break-words font-mono text-sm"
                      >
                        <CodeReference label={step.source.label} />
                        <span className="sr-only">, view the code on GitHub</span>
                      </a>
                    </div>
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
