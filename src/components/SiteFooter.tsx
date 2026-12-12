import { owner } from "@/data/portfolio";

/** Small screens only. The sidebar carries these links on wide screens. */
export function SiteFooter() {
  return (
    <footer className="border-t-2 border-edge px-5 py-6 text-soft lg:hidden">
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        <li>
          <a href={owner.github} target="_blank" rel="noreferrer" className="py-1 hover:text-ink hover:underline">
            GitHub
          </a>
        </li>
        <li>
          <a href={owner.linkedin} target="_blank" rel="noreferrer" className="py-1 hover:text-ink hover:underline">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="py-1 hover:text-ink hover:underline">
            Résumé
          </a>
        </li>
      </ul>
    </footer>
  );
}
