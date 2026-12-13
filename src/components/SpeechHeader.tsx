import type { ReactNode } from "react";
import type { SpeechDetail } from "@/api/types";
import { formatDate } from "@/lib/formatDate";
import { DELIVERY_LABELS, labelOf } from "@/lib/labels";

export function SpeechHeader({ speech, children }: { speech: SpeechDetail; children?: ReactNode }) {
  const { speaker } = speech;

  return (
    <header className="flex flex-col gap-2">
      <p className="text-sm text-muted">
        <time dateTime={speech.date}>{formatDate(speech.date)}</time> · Wahlperiode{" "}
        {speech.legislative_period}, Sitzung {speech.session} · {labelOf(DELIVERY_LABELS, speech.delivery)}
      </p>
      <h1 className="font-display text-3xl font-bold tracking-tight">{speaker.name}</h1>
      <p className="text-muted">{[speaker.faction, speaker.role].filter(Boolean).join(" · ")}</p>
      {speech.agenda_item && <p className="text-sm">{speech.agenda_item}</p>}
      {children}
    </header>
  );
}
