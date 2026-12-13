import { formatDate } from "./formatDate";

export interface QuoteSource {
  speaker: string;
  faction?: string | null;
  date: string;
  legislativePeriod: number | string;
  session: number | string;
  url: string;
}

export function formatQuote(passage: string, source: QuoteSource): string {
  const speaker = source.faction ? `${source.speaker} (${source.faction})` : source.speaker;
  return [
    `„${passage.replace(/\s+/g, " ").trim()}“`,
    `${speaker}, Deutscher Bundestag, ${formatDate(source.date)}, Plenarprotokoll ${source.legislativePeriod}/${source.session}`,
    source.url,
  ].join("\n");
}
