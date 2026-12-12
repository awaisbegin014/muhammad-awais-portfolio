"use client";

import { useEffect, useRef, useState } from "react";

import { navItems, owner } from "@/data/portfolio";

export function SiteHeader() {
  const [active, setActive] = useState("");
  const marker = useRef<HTMLSpanElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const id of ["#top", ...navItems.map((item) => item.href)]) {
      const section = document.querySelector(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // Slide the marker under the link for the section being read.
  useEffect(() => {
    const place = () => {
      const link = links.current[active];
      if (!marker.current) return;
      marker.current.style.opacity = link ? "1" : "0";
      if (!link) return;
      marker.current.style.width = `${link.offsetWidth}px`;
      marker.current.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + link.offsetHeight - 4}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="border-b border-navy-800 bg-navy-950 text-white md:sticky md:top-0 md:z-10">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3">
        <a href="#top" className="py-1 text-lg font-semibold">
          {owner.name}
        </a>
        <nav
          aria-label="Main"
          className="relative flex w-full flex-wrap items-center justify-between gap-x-3 text-[0.9375rem] md:w-auto md:gap-x-7 md:text-[1.0625rem]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              ref={(element) => {
                links.current[item.href] = element;
              }}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              className={`py-2 transition-colors hover:text-white ${active === item.href ? "text-white" : "text-mist"}`}
            >
              {item.label}
            </a>
          ))}
          <a href="/resume.pdf" className="py-2 text-mist transition-colors hover:text-white">
            Résumé
          </a>
          <span
            ref={marker}
            aria-hidden="true"
            className="absolute left-0 top-0 h-0.5 bg-interface-bright opacity-0 transition-[transform,width,opacity] duration-500 ease-out-strong"
          />
        </nav>
      </div>
    </header>
  );
}
