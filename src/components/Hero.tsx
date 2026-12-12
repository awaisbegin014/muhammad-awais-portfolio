import Image from "next/image";

import { owner } from "@/data/portfolio";

import { PageLoad } from "./PageLoad";

export function Hero() {
  return (
    <section id="top" className="page pb-20 pt-12 md:pb-28 md:pt-20">
      <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:gap-16">
        <div>
          <h1 className="max-w-[19ch] text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            I build the <span className="text-interface">interface</span>, the{" "}
            <span className="text-server">server</span> and the <span className="text-data">database</span>.
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-ink-muted md:text-xl">
            I&apos;m {owner.name}, a full-stack developer at Yellow Solutions in Karachi. I built the
            company&apos;s internal CRM, delivered five client websites, and will finish my Computer Science degree
            at FAST-NUCES in 2027.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
            <a href="#work" className="rounded-md bg-ink px-5 py-3 font-medium text-white hover:bg-ink-soft">
              See my work
            </a>
            <a href="#contact" className="link py-2">
              Get in touch
            </a>
          </div>
        </div>
        <Image
          src="/profile.jpg"
          width={400}
          height={400}
          priority
          sizes="(min-width: 768px) 224px, 112px"
          alt={owner.name}
          className="size-28 shrink-0 rounded-lg object-cover md:size-56"
        />
      </div>
      <div className="mt-14 md:mt-20">
        <PageLoad />
      </div>
    </section>
  );
}
