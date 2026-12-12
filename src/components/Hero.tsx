import Image from "next/image";
import type { CSSProperties } from "react";

import { owner } from "@/data/portfolio";

import portrait from "../../public/portrait.webp";

const order = (value: number) => ({ "--order": value }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-sky">
      <div className="page grid items-center gap-12 pb-14 pt-10 lg:min-h-[min(calc(100svh-3.75rem),44rem)] lg:grid-cols-[6fr_5fr] lg:gap-10 lg:py-8">
        <div>
          <h1 className="text-[2.75rem] font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-[4.125rem]">
            <span className="rise block">
              I build the <span className="layer-word text-interface" style={order(0)}>interface</span>,
            </span>
            <span className="rise block" style={order(1)}>
              the <span className="layer-word text-server-text" style={order(1)}>server</span> and
            </span>
            <span className="rise block" style={order(2)}>
              the <span className="layer-word text-data-text" style={order(2)}>database</span>.
            </span>
          </h1>
          <p className="rise mt-6 max-w-[46ch] text-xl text-ink-muted" style={order(4)}>
            I&apos;m <strong className="font-semibold text-ink">{owner.name}</strong>, a full-stack developer at Yellow
            Solutions in Karachi. I built the company&apos;s internal CRM and delivered five client websites.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-lg" style={order(5)}>
            <a href="#work" className="button bg-ink text-white hover:bg-interface">
              See my work
            </a>
            <a href="#contact" className="link">
              Get in touch
            </a>
          </div>
        </div>

        <div className="portrait">
          <div aria-hidden="true" className="portrait-backdrop" />
          <Image
            src={portrait}
            alt={owner.name}
            preload
            quality={90}
            sizes="(min-width: 1024px) 480px, 90vw"
            className="portrait-photo"
          />
        </div>
      </div>
    </section>
  );
}
