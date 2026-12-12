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

/** The frame every page sits in: a sidebar on computers, a top bar on tablets and a bottom menu on phones. */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <header
      className="relative z-10 border-b-2 border-edge bg-paper sm:sticky sm:top-0 sm:flex sm:items-center sm:justify-between sm:px-5 lg:h-svh lg:items-stretch lg:justify-start lg:px-0 lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r-2"
      style={{ viewTransitionName: "sidebar" }}
    >
      <div className="px-5 py-3 sm:px-3 lg:px-4 lg:pb-0 lg:pt-6">
        <Link href="/" transitionTypes={["nav-back"]} className="flex items-center gap-3 rounded-lg">
          <Bit className="size-9" />
          <span className="font-display text-xl font-bold leading-tight sm:max-md:sr-only">{owner.name}</span>
        </Link>
        <p className="mt-5 hidden border-y-2 border-edge py-4 text-soft lg:block">
          Full-stack developer in Karachi. This is where I build, test and ship things.
        </p>
      </div>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 border-t-2 border-edge bg-paper px-1 pb-[env(safe-area-inset-bottom)] sm:static sm:border-t-0 sm:p-0 lg:px-2 lg:pb-3 lg:pt-4"
        style={{ viewTransitionName: "menu" }}
      >
        <ul className="flex text-[0.6875rem] min-[22.5rem]:text-xs sm:gap-x-1 sm:text-[1.0625rem] lg:flex-col lg:gap-1">
          {navItems.map((item) => {
            const isCurrent = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="min-w-0 flex-1 sm:flex-none">
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`my-1.5 flex flex-col items-center gap-1 rounded-lg py-1.5 transition-colors sm:my-0 sm:flex-row sm:gap-3 sm:px-2.5 sm:py-2 lg:px-2 ${
                    isCurrent ? "bg-card font-semibold" : "font-medium hover:bg-card/60"
                  }`}
                >
                  <PixelIcon name={item.icon} className="size-6 sm:max-lg:hidden" />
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
