import { owner } from "@/data/portfolio";

/** Small screens only. The sidebar carries these links on wide screens. */
export function SiteFooter() {
  return (
    <footer className="border-t-2 border-edge px-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] pt-3 text-soft sm:px-8 sm:pb-4 lg:hidden">
      <ul className="flex flex-wrap gap-x-6">
        <li>
          <a href={owner.github} target="_blank" rel="noreferrer" className="inline-block py-2.5 hover:text-ink hover:underline">
            GitHub
          </a>
        </li>
        <li>
          <a href={owner.linkedin} target="_blank" rel="noreferrer" className="inline-block py-2.5 hover:text-ink hover:underline">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="inline-block py-2.5 hover:text-ink hover:underline">
            Résumé
          </a>
        </li>
      </ul>
    </footer>
  );
}
