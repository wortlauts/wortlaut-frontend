import type { SpeechDetail } from "@/api/types";
import { formatDate } from "./formatDate";

export interface QuoteSource {
  speaker: string;
  faction?: string | null;
  role?: string | null;
  date: string;
  legislativePeriod: number | string;
  session: number | string;
  url: string;
}

export function toQuoteSource(speech: SpeechDetail): QuoteSource {
  return {
    speaker: speech.speaker.name,
    faction: speech.speaker.faction,
    role: speech.speaker.role,
    date: speech.date,
    legislativePeriod: speech.legislative_period,
    session: speech.session,
    url: speech.source_url,
  };
}

export function formatQuote(passage: string, source: QuoteSource): string {
  return [
    `„${passage.replace(/\s+/g, " ").trim()}“`,
    `${attributionOf(source)}, Deutscher Bundestag, ${formatDate(source.date)}, Plenarprotokoll ${source.legislativePeriod}/${source.session}`,
    source.url,
  ].join("\n");
}

function attributionOf({ speaker, faction, role }: QuoteSource): string {
  if (faction) {
    return `${speaker} (${faction})`;
  }
  return role ? `${speaker}, ${role}` : speaker;
}
