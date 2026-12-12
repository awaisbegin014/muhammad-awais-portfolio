import { navItems, owner } from "@/data/portfolio";

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-white md:sticky md:top-0 md:z-10">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3">
        <a href="#top" className="py-1 text-lg font-semibold">
          {owner.name}
        </a>
        <nav aria-label="Main" className="flex w-full flex-wrap items-center justify-between gap-x-3 text-[0.9375rem] md:w-auto md:gap-x-6 md:text-[1.0625rem]">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="py-2 hover:underline">
              {item.label}
            </a>
          ))}
          <a href="/resume.pdf" className="py-2 hover:underline">
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
