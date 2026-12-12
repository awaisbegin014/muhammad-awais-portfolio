"use client";

import { Fragment, useRef, useState, type CSSProperties } from "react";

import { layers, type Layer, type Trace } from "@/data/traces";
import { useWaiting } from "@/hooks/useWaiting";

const style: Record<Layer, { card: string; label: string }> = {
  interface: { card: "bg-sky", label: "text-sky-text" },
  server: { card: "bg-sage", label: "text-sage-text" },
  data: { card: "bg-butter", label: "text-butter-text" },
};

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
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-lg">{trace.action}</p>
        <button type="button" onClick={() => setRun((value) => value + 1)} className="link">
          Replay
        </button>
      </div>
      <div key={run}>
        <div aria-hidden="true" className="relative mb-4 h-1 rounded-full bg-line">
          <div className="track-line h-full rounded-full bg-lilac-line" />
          <span className="track-light absolute top-1/2 -ml-2 -mt-2 size-4 rounded-full bg-lilac-text ring-4 ring-white" />
        </div>
        <ol className="grid gap-3 lg:grid-cols-5">
          {trace.steps.map((step, index) => (
            <li
              key={step.title}
              className={`track-step flex flex-col rounded-xl p-4 ${style[step.layer].card}`}
              style={{ "--order": index } as CSSProperties}
            >
              <p className={`font-semibold ${style[step.layer].label}`}>
                {layers.find((layer) => layer.id === step.layer)?.label}
              </p>
              <h3 className="mt-0.5 text-lg font-bold leading-snug">{step.title}</h3>
              <p className="mb-3 mt-1.5 text-[0.9375rem] leading-normal">{step.detail}</p>
              <a
                href={step.source.href}
                target="_blank"
                rel="noreferrer"
                className="mt-auto max-w-full self-start font-mono text-[0.8125rem] underline underline-offset-4 [overflow-wrap:anywhere] hover:decoration-2"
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
