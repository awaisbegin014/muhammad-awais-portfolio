"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Bit, type Mood } from "./Bit";
import { RequestPreview } from "./RequestPreview";

type Draft = { name: string; email: string; subject: string; message: string };

const emptyDraft: Draft = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [draft, setDraft] = useState(emptyDraft);
  const [status, setStatus] = useState<number | null>(null);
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
    setStatus(null);
    submittingRef.current = true;
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(response.status);
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.sent !== true) {
        setOutcome("error");
        setFeedback(typeof result?.error === "string" ? result.error : "Your message could not be sent. Please try again shortly.");
        return;
      }
      setOutcome("success");
      setFeedback("Your message has been sent. Thanks for getting in touch!");
      form.reset();
      setDraft(emptyDraft);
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

  useEffect(() => {
    if (feedback) feedbackRef.current?.focus({ preventScroll: true });
  }, [feedback]);

  function updateDraft(event: FormEvent<HTMLFormElement>) {
    const field = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (field.name in emptyDraft) setDraft((current) => ({ ...current, [field.name]: field.value }));
  }

  const mood: Mood = sending ? "busy" : outcome === "success" ? "happy" : outcome === "error" ? "sad" : "idle";

  return (
    <div className="mt-10 grid gap-10 xl:grid-cols-[3fr_2fr] xl:gap-12">
      <form
        onSubmit={submit}
        onInput={updateDraft}
        aria-label="Contact Awais"
        aria-busy={sending}
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label htmlFor="contact-name" className="block font-semibold">
            Your name
            <input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={100} required disabled={sending} className="field" />
          </label>
          <label htmlFor="contact-email" className="block font-semibold">
            Email address
            <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required disabled={sending} className="field" />
          </label>
        </div>
        <label htmlFor="contact-subject" className="block font-semibold">
          Subject
          <input id="contact-subject" name="subject" minLength={2} maxLength={160} required disabled={sending} className="field" />
        </label>
        <label htmlFor="contact-message" className="block font-semibold">
          Message
          <textarea id="contact-message" name="message" rows={6} minLength={10} maxLength={4000} required disabled={sending} className="field resize-y" />
        </label>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">
            Leave this empty
            <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button type="submit" disabled={sending} className="button disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
        </button>
        {feedback && (
          <p
            ref={feedbackRef}
            tabIndex={-1}
            role={outcome === "error" ? "alert" : "status"}
            className={`font-semibold ${outcome === "error" ? "text-accent" : "text-ink"}`}
          >
            {feedback}
          </p>
        )}
      </form>
      <div className="xl:self-start">
        <Bit mood={mood} className="mx-auto -mb-1 w-28" />
        <RequestPreview draft={draft} sending={sending} status={status} />
      </div>
    </div>
  );
}
