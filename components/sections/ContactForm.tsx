"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

const REASONS = [
  "General inquiry",
  "Business & fleet solutions",
  "Partnerships",
  "Press & media",
  "Careers",
] as const;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    // NOTE: no backend is wired up yet. Wire this to your CRM/email API
    // (e.g. a Next.js Route Handler at app/api/contact/route.ts) before launch.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card-glass flex flex-col items-center rounded-lg p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-volt" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-text">Message received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-muted">
          Thanks for reaching out — our team typically responds within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-glass space-y-5 rounded-lg p-7 md:p-9" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" type="text" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
      </div>

      <div>
        <label htmlFor="reason" className="mb-2 block text-sm font-medium text-text">
          Reason for contact
        </label>
        <select
          id="reason"
          name="reason"
          className="w-full rounded-sm border border-line bg-white/[0.02] px-4 py-3 text-sm text-text outline-none transition-colors focus:border-volt"
        >
          {REASONS.map((r) => (
            <option key={r} value={r} className="bg-panel">
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-sm border border-line bg-white/[0.02] px-4 py-3 text-sm text-text outline-none transition-colors focus:border-volt"
          placeholder="Tell us what you need — rider count, city, timeline, or just a question."
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-text">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="w-full rounded-sm border border-line bg-white/[0.02] px-4 py-3 text-sm text-text outline-none transition-colors focus:border-volt"
      />
    </div>
  );
}
