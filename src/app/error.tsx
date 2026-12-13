"use client";

import { PrimaryButton } from "@/components/PrimaryButton";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-4 px-4 py-16">
      <h1 className="font-display text-2xl font-bold">Das hat gerade nicht geklappt</h1>
      <p className="text-muted">
        Die Daten sind im Moment nicht erreichbar. Bitte versuche es gleich noch einmal.
      </p>
      <PrimaryButton type="button" onClick={reset}>
        Erneut versuchen
      </PrimaryButton>
    </div>
  );
}
