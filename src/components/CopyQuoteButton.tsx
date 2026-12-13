"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { formatQuote, type QuoteSource } from "@/lib/quote";
import { CopyIcon } from "./CopyIcon";
import { useSelectedPassage } from "@/lib/useSelectedPassage";

const MESSAGE_DURATION_MS = 3000;

const MESSAGES = {
  copied: "Zitat kopiert.",
  noSelection: "Erst eine Stelle im Text markieren.",
  failed: "Kopieren nicht möglich.",
} as const;

export function CopyQuoteButton({ source, textId }: { source: QuoteSource; textId: string }) {
  const passage = useSelectedPassage(textId);
  const [status, setStatus] = useState<keyof typeof MESSAGES | null>(null);

  useEffect(() => {
    if (!status) {
      return;
    }
    const dismiss = setTimeout(() => setStatus(null), MESSAGE_DURATION_MS);
    return () => clearTimeout(dismiss);
  }, [status]);

  async function copyQuote() {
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
    <div className="flex flex-col items-end gap-1 text-sm xl:items-start">
      <button
        type="button"
        onMouseDown={keepSelection}
        onClick={copyQuote}
        title="Markierte Stelle mit Quelle kopieren"
        className={`${passage ? "flex" : "hidden xl:flex"} select-none items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 shadow-lg hover:text-accent xl:rounded-md xl:border-transparent xl:bg-transparent xl:px-2 xl:py-1 xl:text-muted xl:shadow-none xl:hover:border-border`}
      >
        <CopyIcon />
        Zitat kopieren
      </button>
      <span
        role="status"
        className="rounded-md border border-border bg-surface px-3 py-1 text-muted shadow-lg empty:hidden xl:max-w-44 xl:border-0 xl:bg-transparent xl:px-2 xl:shadow-none"
      >
        {status && MESSAGES[status]}
      </span>
    </div>
  );
}
