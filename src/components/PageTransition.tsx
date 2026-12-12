import { ViewTransition, type ReactNode } from "react";

const slide = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

/** Slides a page in or out, in the direction set by the link that was followed. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
