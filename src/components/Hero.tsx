"use client";

import Image from "next/image";
import { useState } from "react";

import { owner } from "@/data/portfolio";
import type { Layer } from "@/data/traces";

import { LiveStack } from "./LiveStack";

export function Hero() {
  const [layer, setLayer] = useState<Layer | null>(null);

  const word = (id: Layer, text: string, color: string) => (
    <span className={`layer-word ${color}`} data-active={layer === id}>
      {text}
    </span>
  );

  return (
    <section id="top" className="overflow-hidden bg-navy-950 text-white">
      <div className="page grid items-center gap-14 pb-20 pt-12 lg:min-h-[calc(100svh-4.25rem)] lg:grid-cols-[11fr_10fr] lg:gap-12 lg:py-14">
        <div>
          <h1 className="text-[2.75rem] font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="rise block">I build the {word("interface", "interface", "text-interface-bright")},</span>
            <span className="rise rise-2 block">the {word("server", "server", "text-server-bright")} and</span>
            <span className="rise rise-3 block">the {word("data", "database", "text-data-bright")}.</span>
          </h1>
          <div className="rise rise-4 mt-8 flex items-start gap-5">
            <Image
              src="/profile.jpg"
              width={400}
              height={400}
              priority
              sizes="80px"
              alt=""
              className="size-16 shrink-0 rounded-full object-cover sm:size-20"
            />
            <p className="max-w-[48ch] text-lg text-mist">
              I&apos;m {owner.name}, a full-stack developer at Yellow Solutions in Karachi. This is a working app:
              ask it a question and follow the request.
            </p>
          </div>
          <div className="rise rise-5 mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-lg">
            <a href="#work" className="button bg-white text-navy-950 hover:bg-interface-bright">
              See my work
            </a>
            <a href="#contact" className="link-light py-2">
              Get in touch
            </a>
          </div>
        </div>
        <LiveStack onLayerChange={setLayer} />
      </div>
    </section>
  );
}
