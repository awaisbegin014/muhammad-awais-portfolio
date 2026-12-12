import type { ReactNode } from "react";

import { PixelIcon, type IconName } from "./PixelIcon";

/** The same opening on every page: the icon from the menu, the title and one sentence. */
export function PageHeading({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <header>
      <h1 className="page-title flex items-center gap-4">
        <PixelIcon name={icon} className="size-11 sm:size-12" />
        {title}
      </h1>
      <p className="lead mt-4 max-w-[54ch]">{children}</p>
    </header>
  );
}
