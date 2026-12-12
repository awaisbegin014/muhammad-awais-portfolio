import { Fragment, type CSSProperties } from "react";

import { layers, type Layer, type Trace } from "@/data/traces";

const fill: Record<Layer, string> = {
  interface: "bg-interface text-white",
  server: "bg-server",
  data: "bg-data",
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
  return (
    <div style={{ "--steps": trace.steps.length } as CSSProperties}>
      <div aria-hidden="true" className="relative mb-4 h-1 rounded-full bg-line">
        <div className="track-line h-full rounded-full bg-ink" />
        <span className="track-light absolute top-1/2 -ml-2 -mt-2 size-4 rounded-full bg-ink ring-4 ring-white" />
      </div>
      <ol className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-3 pt-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {trace.steps.map((step, index) => (
          <li
            key={step.title}
            className={`track-step relative flex w-64 shrink-0 snap-start flex-col rounded-xl p-4 lg:w-auto ${fill[step.layer]}`}
            style={{ "--order": index } as CSSProperties}
          >
            <p className="text-[0.9375rem]">{layers.find((layer) => layer.id === step.layer)?.label}</p>
            <h4 className="mt-0.5 text-lg font-bold leading-snug">{step.title}</h4>
            <p className="mb-3 mt-1.5 text-[0.9375rem] leading-normal">{step.detail}</p>
            <a
              href={step.source.href}
              target="_blank"
              rel="noreferrer"
              className="mt-auto max-w-full self-start [overflow-wrap:anywhere] font-mono text-[0.8125rem] font-medium underline underline-offset-4 hover:decoration-2"
            >
              <CodeReference label={step.source.label} />
              <span className="sr-only">, view the code on GitHub</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
