"use client";

import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from "react";

import { questions, topics, type Topic } from "@/data/answers";
import type { Layer } from "@/data/traces";
import { prefersReducedMotion, useScrollFrame } from "@/hooks/useScrollFrame";

const HOP = 480;

type Reply = { answer: string; milliseconds: number } | { error: string };

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function request(topic: Topic): Promise<Reply> {
  const started = performance.now();
  try {
    const response = await fetch(`/api/ask?topic=${topic}`, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const { answer } = (await response.json()) as { answer: string };
    return { answer, milliseconds: Math.round(performance.now() - started) };
  } catch {
    return { error: "The server didn't answer. Please try again." };
  }
}

/**
 * A small working app drawn as three layers. Asking a question sends a real
 * request, and the light shows which layer is handling it.
 */
export function LiveStack({ onLayerChange }: { onLayerChange: (layer: Layer | null) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [layer, setLayer] = useState<Layer | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [reply, setReply] = useState<Reply | null>(null);
  const [readRecord, setReadRecord] = useState(false);
  const [asked, setAsked] = useState(false);

  function moveTo(next: Layer | null) {
    setLayer(next);
    onLayerChange(next);
  }

  async function ask(next: Topic) {
    if (busy.current) return;
    busy.current = true;
    const hop = prefersReducedMotion() ? 0 : HOP;
    setTopic(next);
    setReply(null);
    setReadRecord(false);
    const pending = request(next);
    moveTo("server");
    await wait(hop);
    moveTo("data");
    await wait(hop);
    const result = await pending;
    setReadRecord("answer" in result);
    moveTo("server");
    await wait(hop);
    moveTo("interface");
    setReply(result);
    await wait(hop * 2);
    moveTo(null);
    busy.current = false;
  }

  // Run one request on arrival so visitors see what the layers do.
  const introduce = useEffectEvent(() => {
    if (!busy.current && topic === null) void ask("work");
  });
  useEffect(() => {
    const timer = setTimeout(introduce, 1300);
    return () => clearTimeout(timer);
  }, []);

  // Pull the layers apart as the hero scrolls away.
  useScrollFrame(() => {
    if (!stage.current || prefersReducedMotion()) return;
    const spread = Math.min(window.scrollY / 500, 1);
    stage.current.style.setProperty("--spread", spread.toFixed(3));
  });

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !scene.current || prefersReducedMotion()) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    scene.current.style.setProperty("--turn", `${x * 10}deg`);
    scene.current.style.setProperty("--lean", `${y * -8}deg`);
  }

  function settle() {
    scene.current?.style.setProperty("--turn", "0deg");
    scene.current?.style.setProperty("--lean", "0deg");
  }

  const status = reply && "answer" in reply ? `200 in ${reply.milliseconds} ms` : null;

  return (
    <div ref={stage} className="stack-stage" onPointerMove={tilt} onPointerLeave={settle}>
      <div ref={scene} className="stack-scene" data-layer={layer ?? "interface"}>
        <div className="stack-panel stack-data" data-active={layer === "data"}>
          <p className="font-bold">Data</p>
          <p className="truncate font-mono text-sm">
            {readRecord && topic ? `read answers.${topic}` : "data/answers.ts"}
          </p>
        </div>

        <div className="stack-panel stack-server" data-active={layer === "server"}>
          <p className="font-bold">Server</p>
          <p className="truncate font-mono text-sm">
            {topic ? `GET /api/ask?topic=${topic}` : "Waiting for a request"}
          </p>
        </div>

        <div className="stack-panel stack-interface" data-active={layer === "interface"}>
          <p className="font-bold text-interface">Interface</p>
          <p className="mt-1 text-xl font-semibold">Ask me something</p>
          <div className="mt-2.5 grid gap-1.5">
            {topics.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={topic === item}
                onClick={() => {
                  setAsked(true);
                  void ask(item);
                }}
                className="stack-question"
              >
                {questions[item]}
              </button>
            ))}
          </div>
          <div className="mt-3 min-h-28" aria-live={asked ? "polite" : "off"}>
            {reply && (
              <div className="answer">
                <p>{"answer" in reply ? reply.answer : reply.error}</p>
                {status && <p className="mt-1 font-mono text-sm text-server-text">{status}</p>}
              </div>
            )}
          </div>
        </div>

        <span aria-hidden="true" className="stack-light" />
      </div>
    </div>
  );
}
