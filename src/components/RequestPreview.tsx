type Props = {
  draft: Record<string, string>;
  sending: boolean;
  status: number | null;
};

const MAX_PREVIEW = 160;

function describe({ sending, status }: Pick<Props, "sending" | "status">) {
  if (sending) return "Sending your request…";
  if (status === null) return "Waiting for you to press send";
  return status < 300 ? `${status}, delivered` : `${status}, not delivered`;
}

/** Shows the request the form will send, updating as the visitor types. */
export function RequestPreview({ draft, sending, status }: Props) {
  const fields = Object.entries(draft);

  return (
    <div aria-hidden="true" className="panel overflow-hidden">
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
      <p className="border-t-2 border-edge px-4 py-3 font-semibold">{describe({ sending, status })}</p>
    </div>
  );
}
