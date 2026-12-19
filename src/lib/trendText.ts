import type { SearchQuery } from "@/search/searchQuery";

export function trendSubject({ q, speaker }: SearchQuery): string {
  const bySpeaker = speaker ? ` von ${speaker}` : "";
  const containingTerm = q ? ` mit „${q}“` : "";
  return `Reden${bySpeaker}${containingTerm}`;
}

export function trendDescription({ q, faction, speaker }: SearchQuery, normalized: boolean): string {
  const factionNote = faction ? ` Nur Reden der Fraktion ${faction}.` : "";
  const speakerNote = q && speaker ? ` Nur Reden von „${speaker}“.` : "";
  return measureDescription({ q, speaker }, normalized) + factionNote + speakerNote;
}

function measureDescription({ q, speaker }: SearchQuery, normalized: boolean): string {
  if (normalized) {
    return "Anteil der Reden mit dem Begriff an allen Reden im Zeitraum.";
  }
  if (q) {
    return "Anzahl der Reden, in denen der Begriff vorkommt.";
  }
  return `Anzahl der Reden von „${speaker}“.`;
}
