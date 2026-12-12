type Props = {
  draft: Record<string, string>;
  sending: boolean;
  status: number | null;
};

const MAX_PREVIEW = 160;

function describe({ sending, status }: Pick<Props, "sending" | "status">) {
  if (sending) return { text: "Sending your request…", color: "bg-butter-line" };
  if (status === null) return { text: "Waiting for you to press send", color: "bg-sky-line" };
  if (status < 300) return { text: `${status}, delivered`, color: "bg-sage-line" };
  return { text: `${status}, not delivered`, color: "bg-error" };
}

/** Shows the request the form will send, updating as the visitor types. */
export function RequestPreview({ draft, sending, status }: Props) {
  const state = describe({ sending, status });
  const fields = Object.entries(draft);

  return (
    <div aria-hidden="true" className="self-start rounded-2xl bg-paper p-6 lg:sticky lg:top-24">
      <p className="text-lg font-bold">What my server receives</p>
      <p className="text-ink-muted">It writes itself as you type.</p>
      <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white p-4 font-mono text-sm leading-7">
        <p>
          <span className="font-semibold text-sage-text">POST</span> /api/contact
        </p>
        <p className="mt-2 text-ink-muted">{"{"}</p>
        {fields.map(([key, value], index) => {
          const text = value.length > MAX_PREVIEW ? `${value.slice(0, MAX_PREVIEW)}…` : value;
          return (
            <p key={key} className="pl-4 [overflow-wrap:anywhere]">
              <span className="text-lilac-text">&quot;{key}&quot;</span>:{" "}
              <span className={value ? "rounded bg-sky px-1" : "text-ink-muted"}>{JSON.stringify(text)}</span>
              {index < fields.length - 1 && ","}
            </p>
          );
        })}
        <p className="text-ink-muted">{"}"}</p>
      </div>
      <p className="mt-4 flex items-center gap-2.5 font-semibold">
        <span className={`size-2.5 rounded-full transition-colors duration-300 ${state.color}`} />
        {state.text}
      </p>
    </div>
  );
}
