"use client";

import { useRef, type CSSProperties } from "react";

import { layers, type Trace } from "@/data/traces";
import { useWaiting } from "@/hooks/useWaiting";

import { PixelIcon } from "./PixelIcon";

/** One real action, lighting up each layer it passes through. Each box opens its code. */
export function RequestTrack({ trace }: { trace: Trace }) {
  const root = useRef<HTMLDivElement>(null);
  const waiting = useWaiting(root);

  return (
    <div ref={root} data-waiting={waiting}>
      <p className="mb-4 text-lg font-semibold">{trace.action}</p>
      <ol className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-5">
        {trace.steps.map((step, index) => (
          <li
            key={step.title}
            className="panel lift track-step relative px-3.5 py-3 sm:last:col-span-2 xl:last:col-span-1"
            style={{ "--order": index } as CSSProperties}
          >
            <p className="flex items-center gap-2 text-sm text-soft">
              <PixelIcon name={layers[step.layer].icon} className="size-4 text-ink" />
              {layers[step.layer].label}
              <a
                href={step.source.href}
                title={step.source.label}
                target="_blank"
                rel="noreferrer"
                className="link ml-auto after:absolute after:inset-0 after:rounded-lg"
              >
                Code<span className="sr-only"> for “{step.title}” on GitHub</span>
              </a>
            </p>
            <h3 className="mt-1.5 text-lg">{step.title}</h3>
            <p className="mt-0.5 text-[0.9375rem] leading-snug">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
