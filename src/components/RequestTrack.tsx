"use client";

import { Fragment, useRef, useState, type CSSProperties } from "react";

import { layers, type Trace } from "@/data/traces";
import { useWaiting } from "@/hooks/useWaiting";

import { PixelIcon } from "./PixelIcon";

/** A file name and line number that can wrap between words instead of inside them. */
function CodeReference({ label }: { label: string }) {
  return label.split(/(?<=_)|(?=[.:])|(?<=[a-z])(?=[A-Z])/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

/** One real action, lighting up each layer it passes through. */
export function RequestTrack({ trace }: { trace: Trace }) {
  const root = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(root);
  // Changing the key restarts the animation.
  const [run, setRun] = useState(0);

  return (
    <div ref={root} data-waiting={waiting} style={{ "--steps": trace.steps.length } as CSSProperties}>
      <div className="mb-5 flex items-center justify-between gap-x-5">
        <p className="text-lg font-semibold">{trace.action}</p>
        <button type="button" onClick={() => setRun((value) => value + 1)} className="button-quiet shrink-0">
          Run again
        </button>
      </div>
      <div key={run} className="relative pl-8 xl:pl-0">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-2 w-1 rounded-full bg-edge xl:relative xl:left-0 xl:mb-5 xl:h-1 xl:w-auto"
        >
          <div className="track-line h-full rounded-full bg-soft" />
          <span className="track-box absolute size-5 rounded border-2 border-ink bg-accent" />
        </div>
        <ol className="grid gap-3 xl:grid-cols-5">
          {trace.steps.map((step, index) => (
            <li
              key={step.title}
              className="panel track-step flex flex-col p-4"
              style={{ "--order": index } as CSSProperties}
            >
              <p className="flex items-center gap-2.5 text-[0.9375rem] text-soft">
                <PixelIcon name={layers[step.layer].icon} className="size-5 text-ink" />
                {layers[step.layer].label}
              </p>
              <h3 className="mt-2.5 text-lg">{step.title}</h3>
              <p className="mb-3 mt-1.5 text-[0.9375rem] leading-normal">{step.detail}</p>
              <a
                href={step.source.href}
                target="_blank"
                rel="noreferrer"
                className="link mt-auto max-w-full self-start py-1.5 font-mono text-[0.8125rem] [overflow-wrap:anywhere]"
              >
                <CodeReference label={step.source.label} />
                <span className="sr-only">, view the code on GitHub</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
