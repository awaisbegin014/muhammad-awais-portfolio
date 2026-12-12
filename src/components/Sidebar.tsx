"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems, owner } from "@/data/portfolio";

import { Bit } from "./Bit";
import { PixelIcon } from "./PixelIcon";

const elsewhere = [
  { label: "GitHub", href: owner.github },
  { label: "LinkedIn", href: owner.linkedin },
  { label: "Résumé", href: "/resume.pdf" },
];

/** The frame every page sits in: a sidebar on wide screens, a top bar on small ones. */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <header
      className="border-b-2 border-edge bg-paper lg:sticky lg:top-0 lg:flex lg:h-svh lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r-2"
      style={{ viewTransitionName: "sidebar" }}
    >
      <div className="px-5 pt-4 lg:px-4 lg:pt-6">
        <Link href="/" transitionTypes={["nav-back"]} className="flex items-center gap-3 rounded-lg">
          <Bit className="size-9" />
          <span className="font-display text-xl font-bold leading-tight">{owner.name}</span>
        </Link>
        <p className="mt-5 hidden border-y-2 border-edge py-4 text-soft lg:block">
          Full-stack developer in Karachi. This is where I build, test and ship things.
        </p>
      </div>
      <nav aria-label="Main" className="px-3 pb-3 pt-2 lg:px-2 lg:pt-4">
        <ul className="flex flex-wrap justify-between text-[0.9375rem] sm:justify-start sm:gap-x-1 sm:text-[1.0625rem] lg:flex-col lg:gap-1">
          {navItems.map((item) => {
            const isCurrent = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-1.5 py-1.5 transition-colors sm:px-2 lg:py-2 ${
                    isCurrent ? "bg-card font-semibold" : "font-medium hover:bg-card/60"
                  }`}
                >
                  <PixelIcon name={item.icon} className="hidden size-6 sm:block" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <ul className="mt-auto hidden flex-wrap gap-x-4 gap-y-1 px-4 py-5 text-soft lg:flex">
        {elsewhere.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
