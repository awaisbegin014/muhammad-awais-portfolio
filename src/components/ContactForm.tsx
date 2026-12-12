"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [outcome, setOutcome] = useState<"success" | "error" | null>(null);
  const feedbackRef = useRef<HTMLParagraphElement>(null);
  const submittingRef = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") ?? "").trim(),
      email: String(values.get("email") ?? "").trim(),
      subject: String(values.get("subject") ?? "").trim(),
      message: String(values.get("message") ?? "").trim(),
      website: String(values.get("website") ?? ""),
    };
    if (payload.name.length < 2 || payload.subject.length < 2 || payload.message.length < 10) {
      setOutcome("error");
      setFeedback("Please add your name, a subject, and a message of at least 10 characters.");
      return;
    }
    setFeedback("");
    setOutcome(null);
    submittingRef.current = true;
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.sent !== true) {
        setOutcome("error");
        setFeedback(typeof result?.error === "string" ? result.error : "Your message could not be sent. Please try again shortly.");
        return;
      }
      setOutcome("success");
      setFeedback("Your message has been sent. Thanks for getting in touch!");
      form.reset();
    } catch (error) {
      setOutcome("error");
      setFeedback(error instanceof Error && error.name === "TimeoutError"
        ? "Sending took too long to confirm. Your message is still here; please wait a moment before trying again."
        : "Unable to connect. Please check your connection and try again. Your message is still here.");
    } finally {
      submittingRef.current = false;
      setSending(false);
    }
  }

  useEffect(() => { if (feedback) feedbackRef.current?.focus({ preventScroll: true }); }, [feedback]);

  return (
    <form onSubmit={submit} aria-label="Contact Awais" aria-busy={sending} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor="contact-name" className="block font-medium">
          Your name
          <input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={100} required disabled={sending} className="field" />
        </label>
        <label htmlFor="contact-email" className="block font-medium">
          Email address
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={sending} className="field" />
        </label>
      </div>
      <label htmlFor="contact-subject" className="block font-medium">
        Subject
        <input id="contact-subject" name="subject" minLength={2} maxLength={160} required disabled={sending} className="field" />
      </label>
      <label htmlFor="contact-message" className="block font-medium">
        Message
        <textarea id="contact-message" name="message" rows={4} minLength={10} maxLength={4000} required disabled={sending} className="field resize-y" />
      </label>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">
          Leave this empty
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" disabled={sending} className="button bg-ink text-lg text-white hover:bg-white hover:text-ink disabled:opacity-60">
        {sending ? "Sending…" : "Send message"}
      </button>
      {feedback && (
        <p
          ref={feedbackRef}
          tabIndex={-1}
          role={outcome === "error" ? "alert" : "status"}
          className={`rounded-xl bg-white px-4 py-3 font-medium ${outcome === "error" ? "text-error" : "text-server-text"}`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
