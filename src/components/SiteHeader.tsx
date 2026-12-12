"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems, owner } from "@/data/portfolio";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header
      className="border-b border-line bg-white/90 backdrop-blur-md md:sticky md:top-0 md:z-10"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-0.5 py-2.5">
        <Link href="/" transitionTypes={["nav-back"]} className="py-1.5 text-lg font-bold">
          {owner.name}
        </Link>
        <nav
          aria-label="Main"
          className="flex w-full flex-wrap items-center justify-between gap-x-2 text-[0.9375rem] md:w-auto md:gap-x-1 md:text-[1.0625rem]"
        >
          {navItems.map((item) => {
            const isCurrent = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`-mx-1.5 rounded-lg px-1.5 py-1.5 transition-colors md:mx-0 md:px-3 ${
                  isCurrent ? "bg-sky font-semibold" : "text-ink-soft hover:bg-paper hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="/resume.pdf"
            className="-mx-1.5 rounded-lg px-1.5 py-1.5 text-ink-soft transition-colors hover:bg-paper hover:text-ink md:mx-0 md:px-3"
          >
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
