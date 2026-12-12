import type { CSSProperties } from "react";

import { PixelIcon, type IconName } from "./PixelIcon";

const stages: { name: string; icon: IconName; tools: string }[] = [
  { name: "Code", icon: "computer", tools: "React, Node.js, Django, .NET" },
  { name: "Build", icon: "package", tools: "Docker, GitHub Actions" },
  { name: "Test", icon: "clipboard", tools: "Vitest, API tests" },
  { name: "Ship", icon: "server", tools: "Vercel, Render, Linux" },
];

/** How a project gets from code to people, with the tools used at each stage. */
export function Pipeline() {
  return (
    <ol className="panel p-5 sm:grid sm:grid-cols-4 sm:gap-x-6">
      {stages.map((stage, index) => (
        <li key={stage.name} className="stage flex gap-4 sm:block" style={{ "--order": index } as CSSProperties}>
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
            <PixelIcon name={stage.icon} className="size-7" />
            {index < stages.length - 1 && (
              <span aria-hidden="true" className="stage-line mb-1.5 w-0.5 flex-1 bg-deep sm:mb-0 sm:h-0.5 sm:w-auto" />
            )}
          </div>
          <div className={index < stages.length - 1 ? "pb-4 sm:pb-0" : undefined}>
            <p className="font-display text-lg font-bold sm:mt-2.5">{stage.name}</p>
            <p className="text-[0.9375rem] text-soft">{stage.tools}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
