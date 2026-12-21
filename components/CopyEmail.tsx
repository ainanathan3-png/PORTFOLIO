"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); fall back to the mail app.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2.5 rounded-lg border border-line-strong bg-surface px-4 font-mono text-sm text-ink transition-colors hover:border-field hover:bg-raised">
      {email}
      {copied ? <Check size={15} aria-hidden="true" className="text-success" /> : <Copy size={15} aria-hidden="true" className="text-muted" />}
      <span className="sr-only" aria-live="polite">{copied ? "Email copied to clipboard" : "Copy email address"}</span>
    </button>
  );
}
