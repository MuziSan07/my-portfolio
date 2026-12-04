"use client";

import { useState } from "react";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

export function ContactForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong");
      setState({ status: "sent" });
      form.reset();
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  if (state.status === "sent") {
    return (
      <div className="card p-8">
        <p className="text-xl font-semibold">Got it.</p>
        <p className="mt-2 text-fg-muted">I will reply within one working day. If it is urgent, email me directly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-7">
      {/* Honeypot: bots fill it, humans never see it. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-fg-muted">Name</span>
          <input name="name" required minLength={2} maxLength={80} placeholder="Your name" className="mt-1.5" autoComplete="name" />
        </label>
        <label className="block text-sm">
          <span className="text-fg-muted">Email</span>
          <input name="email" type="email" required maxLength={120} placeholder="you@company.com" className="mt-1.5" autoComplete="email" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-fg-muted">What are you building?</span>
        <textarea name="message" required minLength={20} maxLength={3000} rows={5} placeholder="The problem, who it is for, and any deadline or budget range." className="mt-1.5" />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-fg-faint">Replies within one working day.</p>
        <button type="submit" disabled={state.status === "sending"} className="btn btn-primary disabled:opacity-60">
          {state.status === "sending" ? "Sending…" : "Send"}
        </button>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-400">
          {state.message}
        </p>
      )}
    </form>
  );
}
