"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site-data";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
const initialFields: Fields = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [draftReady, setDraftReady] = useState(false);

  function updateField(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setDraftReady(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!fields.name.trim()) nextErrors.name = "Please enter your name.";
    if (!fields.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!fields.subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (!fields.message.trim()) nextErrors.message = "Please enter a message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    const body = `${fields.message.trim()}\n\nFrom: ${fields.name.trim()}\nEmail: ${fields.email.trim()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`;
    setDraftReady(true);
  }

  const inputClass = "mt-2 w-full rounded-lg border bg-[#fbfcf9] px-4 py-3.5 text-sm text-ink placeholder:text-[#a0aaa2] focus:border-forest focus:outline-2 focus:outline-offset-2 focus:outline-forest";
  const fieldClass = (key: keyof Fields) => `${inputClass} ${errors[key] ? "border-[#b9473e]" : "border-[#dfe6dc]"}`;
  const errorMessage = (key: keyof Fields) => errors[key] && <p id={`${key}-error`} className="mt-2 text-xs text-[#a3332d]">{errors[key]}</p>;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[#e3e9df] bg-white p-6 shadow-[0_10px_40px_rgba(29,41,37,0.04)] sm:p-9">
      <h2 className="font-display text-2xl tracking-tight">Send a little hello.</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Fill this in and your email app will open with a draft ready to send.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div><label htmlFor="name" className="text-xs font-semibold">Name</label><input id="name" name="name" autoComplete="name" value={fields.name} onChange={(event) => updateField("name", event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass("name")} placeholder="Your name" />{errorMessage("name")}</div>
        <div><label htmlFor="email" className="text-xs font-semibold">Email</label><input id="email" name="email" type="email" autoComplete="email" value={fields.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass("email")} placeholder="you@example.com" />{errorMessage("email")}</div>
        <div className="sm:col-span-2"><label htmlFor="subject" className="text-xs font-semibold">Subject</label><input id="subject" name="subject" value={fields.subject} onChange={(event) => updateField("subject", event.target.value)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} className={fieldClass("subject")} placeholder="What would you like to talk about?" />{errorMessage("subject")}</div>
        <div className="sm:col-span-2"><label htmlFor="message" className="text-xs font-semibold">Message</label><textarea id="message" name="message" rows={6} value={fields.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className={`${fieldClass("message")} resize-y`} placeholder="Tell me a little more..." />{errorMessage("message")}</div>
      </div>
      <button type="submit" className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-forest px-6 text-sm font-semibold text-white transition-colors hover:bg-[#244b38]">Open email draft <ArrowUpRight size={16} aria-hidden="true" /></button>
      <p aria-live="polite" className="mt-4 text-sm leading-6 text-forest">{draftReady ? "Your draft is ready to open in your email app. Please send it from there; it hasn't been sent yet." : ""}</p>
    </form>
  );
}
