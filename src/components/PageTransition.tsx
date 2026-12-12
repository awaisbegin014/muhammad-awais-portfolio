import { ViewTransition, type ReactNode } from "react";

const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

/** The content area of a page. It slides in the direction set by the link that was followed. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <div className="mx-auto max-w-[64rem] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-12">{children}</div>
    </ViewTransition>
  );
}
