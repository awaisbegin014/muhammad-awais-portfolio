import { Bit, type Mood } from "./Bit";

type Props = {
  draft: Record<string, string>;
  sending: boolean;
  status: number | null;
};

const MAX_PREVIEW = 160;

function describe({ sending, status }: Pick<Props, "sending" | "status">): { text: string; mood: Mood } {
  if (sending) return { text: "Sending your request…", mood: "busy" };
  if (status === null) return { text: "Waiting for you to press send", mood: "idle" };
  return status < 300
    ? { text: `${status}, delivered`, mood: "happy" }
    : { text: `${status}, not delivered`, mood: "sad" };
}

/** Shows the request the form will send, updating as the visitor types. Phones skip it: it would sit out of view. */
export function RequestPreview({ draft, sending, status }: Props) {
  const fields = Object.entries(draft);
  const state = describe({ sending, status });

  return (
    <div aria-hidden="true" className="panel hidden self-start overflow-hidden sm:block">
      <div className="border-b-2 border-edge px-4 py-3">
        <p className="font-semibold">What my server receives</p>
        <p className="text-[0.9375rem] text-soft">It writes itself as you type.</p>
      </div>
      <div className="bg-light p-4 font-mono text-[0.8125rem] leading-6">
        <p>
          <span className="font-bold text-accent">POST</span> /api/contact
        </p>
        <p className="mt-2 text-soft">{"{"}</p>
        {fields.map(([key, value], index) => {
          const text = value.length > MAX_PREVIEW ? `${value.slice(0, MAX_PREVIEW)}…` : value;
          return (
            <p key={key} className="pl-4 [overflow-wrap:anywhere]">
              <span className="text-soft">&quot;{key}&quot;:</span>{" "}
              <span className={value ? "rounded bg-card px-1" : "text-soft"}>{JSON.stringify(text)}</span>
              {index < fields.length - 1 && ","}
            </p>
          );
        })}
        <p className="text-soft">{"}"}</p>
      </div>
      <p className="flex items-center gap-3 border-t-2 border-edge px-4 py-3 font-semibold">
        <Bit mood={state.mood} className="size-7" />
        {state.text}
      </p>
    </div>
  );
}
