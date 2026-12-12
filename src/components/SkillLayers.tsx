"use client";

import { useRef } from "react";

import type { SkillGroup } from "@/data/portfolio";
import type { Layer } from "@/data/traces";
import { useWaiting } from "@/hooks/useWaiting";

const background: Record<Layer, string> = {
  interface: "bg-interface-bright",
  server: "bg-server-bright",
  data: "bg-data-bright",
};

/** The three layers from the hero, dealt out side by side. */
export function SkillLayers({ groups }: { groups: (SkillGroup & { layer: Layer })[] }) {
  const root = useRef<HTMLDListElement>(null);
  const waiting = useWaiting(root);

  return (
    <dl ref={root} data-waiting={waiting} className="mt-8 grid gap-4 lg:grid-cols-3">
      {groups.map((group, index) => (
        <div
          key={group.title}
          className={`skill-layer rounded-2xl p-6 md:p-8 ${background[group.layer]}`}
          style={{ "--index": index, zIndex: groups.length - index } as React.CSSProperties}
        >
          <dt className="text-2xl font-bold">{group.title}</dt>
          <dd className="mt-3 text-lg">{group.skills.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
