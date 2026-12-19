import type {
  FacetValue,
  SearchHit,
  SearchResponse,
  SpeakerSuggestion,
  SpeechDetail,
  TrendResponse,
} from "@/api/types";

const EXCERPT_LENGTH = 200;
export const PAGE_SIZE = 20;

type Bucket = "year" | "legislative_period";
export type TrendCount = [key: string, count: number, total: number];

export function markTerm(text: string, term: string): string {
  return text.replaceAll(term, `<mark>${term}</mark>`);
}

function hitOf(speech: SpeechDetail, highlight: string): SearchHit {
  return {
    id: speech.id,
    legislative_period: speech.legislative_period,
    session: speech.session,
    date: speech.date,
    agenda_item: speech.agenda_item,
    delivery: speech.delivery,
    speaker: speech.speaker,
    word_count: speech.word_count,
    source_url: speech.source_url,
    highlights: [highlight],
  };
}

function facetValues(keys: string[]): FacetValue[] {
  const counts = new Map<string, number>();
  keys.forEach((key) => counts.set(key, (counts.get(key) ?? 0) + 1));
  return [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count);
}

interface SearchResponseOptions {
  term?: string;
  total?: number;
  page?: number;
}

export function searchResponse(
  speeches: SpeechDetail[],
  { term, total = speeches.length, page = 1 }: SearchResponseOptions = {},
): SearchResponse {
  return {
    total,
    page,
    page_size: PAGE_SIZE,
    hits: speeches.map((speech) =>
      hitOf(speech, term ? markTerm(speech.text, term) : speech.text.slice(0, EXCERPT_LENGTH)),
    ),
    facets: {
      faction: facetValues(speeches.flatMap(({ speaker }) => (speaker.faction ? [speaker.faction] : []))),
      legislative_period: facetValues(speeches.map((speech) => String(speech.legislative_period))),
      reaction: facetValues(speeches.flatMap((speech) => speech.reactions.map((reaction) => reaction.type))),
    },
  };
}

export function trendResponse(bucket: Bucket, counts: TrendCount[], normalized = false): TrendResponse {
  return {
    bucket,
    normalized,
    points: counts.map(([key, count, total]) => ({
      key,
      count,
      total,
      ratio: normalized ? (total === 0 ? 0 : count / total) : null,
    })),
  };
}

export function speechWithMarkedTerm(speech: SpeechDetail, term: string): SpeechDetail {
  return { ...speech, highlighted_text: markTerm(speech.text, term) };
}

export function suggestionOf(speech: SpeechDetail): SpeakerSuggestion {
  const { id, name, faction } = speech.speaker;
  return { id, name, faction };
}

export function problem(status: number, title: string) {
  return { title, status };
}
