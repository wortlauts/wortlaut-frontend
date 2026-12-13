"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { formatQuote, type QuoteSource } from "@/lib/quote";

const MESSAGES = {
  copied: "Zitat mit Quelle kopiert.",
  noSelection: "Markiere zuerst eine Stelle in der Rede.",
  failed: "Kopieren nicht möglich.",
} as const;

export function QuoteCopier({ source, children }: { source: QuoteSource; children: ReactNode }) {
  const textRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<keyof typeof MESSAGES | null>(null);

  function selectedPassage(): string {
    const selection = document.getSelection();
    const isInSpeech =
      selection !== null &&
      textRef.current?.contains(selection.anchorNode) &&
      textRef.current.contains(selection.focusNode);
    return isInSpeech ? selection.toString().trim() : "";
  }

  async function copyQuote() {
    const passage = selectedPassage();
    if (!passage) {
      setStatus("noSelection");
      return;
    }

    try {
      await navigator.clipboard.writeText(formatQuote(passage, source));
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const keepSelection = (event: MouseEvent) => event.preventDefault();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          onMouseDown={keepSelection}
          onClick={copyQuote}
          className="rounded-md border border-border bg-surface px-3 py-1.5 font-medium hover:underline"
        >
          Markierte Stelle als Zitat kopieren
        </button>
        <span role="status" className="text-muted">
          {status && MESSAGES[status]}
        </span>
      </div>
      <div ref={textRef}>{children}</div>
    </div>
  );
}
