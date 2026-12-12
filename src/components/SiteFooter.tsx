import { owner } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-7 text-ink-muted">
        <p>{owner.name}, Karachi</p>
        <ul className="flex flex-wrap gap-x-6">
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
            <a href="/resume.pdf" className="py-1 hover:text-ink hover:underline">
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
