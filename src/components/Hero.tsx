"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

import { owner } from "@/data/portfolio";
import type { Layer } from "@/data/traces";

import { LiveStack } from "./LiveStack";

const order = (value: number) => ({ "--order": value }) as CSSProperties;

export function Hero() {
  const [layer, setLayer] = useState<Layer | null>(null);

  const word = (id: Layer, text: string, color: string) => (
    <span className={`layer-word ${color}`} data-active={layer === id}>
      {text}
    </span>
  );

  return (
    <section id="top" className="overflow-hidden bg-sky">
      <div className="page grid items-center gap-12 pb-16 pt-10 lg:min-h-[min(calc(100svh-3.75rem),46rem)] lg:grid-cols-[6fr_5fr] lg:gap-10 lg:py-8">
        <div>
          <h1 className="text-[2.75rem] font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-[4.125rem]">
            <span className="rise block">I build the {word("interface", "interface", "text-interface")},</span>
            <span className="rise block" style={order(1)}>
              the {word("server", "server", "text-server-text")} and
            </span>
            <span className="rise block" style={order(2)}>
              the {word("data", "database", "text-data-text")}.
            </span>
          </h1>
          <div className="rise mt-7 flex items-center gap-5" style={order(4)}>
            <Image
              src="/profile.jpg"
              width={400}
              height={400}
              priority
              sizes="96px"
              alt=""
              className="size-20 shrink-0 rounded-full object-cover sm:size-24"
            />
            <p className="max-w-[44ch] text-lg text-ink-muted">
              I&apos;m <strong className="font-semibold text-ink">{owner.name}</strong>, a full-stack developer at
              Yellow Solutions in Karachi. Ask a question and watch the request travel.
            </p>
          </div>
          <div className="rise mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-lg" style={order(5)}>
            <a href="#work" className="button bg-ink text-white hover:bg-interface">
              See my work
            </a>
            <a href="#contact" className="link">
              Get in touch
            </a>
          </div>
        </div>
        <LiveStack onLayerChange={setLayer} />
      </div>
    </section>
  );
}
