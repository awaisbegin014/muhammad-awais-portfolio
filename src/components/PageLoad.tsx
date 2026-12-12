"use client";

import { useEffect, useState } from "react";

/** Shows how long this page really took to load in the visitor's browser. */
export function PageLoad() {
  const [milliseconds, setMilliseconds] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // loadEventEnd is only filled in after the load event has finished.
    const measure = () => {
      timer = setTimeout(() => {
        const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
        if (entry?.loadEventEnd > 0) setMilliseconds(Math.round(entry.loadEventEnd));
      }, 0);
    };
    if (document.readyState === "complete") measure();
    else window.addEventListener("load", measure, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", measure);
    };
  }, []);

  return <p>{milliseconds ? `This page reached you in ${milliseconds} ms.` : "Thanks for stopping by."}</p>;
}
