import {
  BUDGET_SPEECHES,
  BUDGET_SPEECH_COUNT,
  EARLIER_SPEECH_OF_SAME_SPEAKER,
  SPEAKER,
  SPEAKER_NAME_PREFIX,
  SPEECHES_ABOUT_DIGITALISATION,
  SPEECHES_OF_SPEAKER,
  SPEECH_ABOUT_DIGITALISATION,
  SPEECH_OF_OTHER_FACTION,
  TERM,
  TERM_REJECTED_BY_API,
  TERM_WHILE_API_IS_DOWN,
  TERM_WITHOUT_HITS,
  TERM_WITHOUT_TREND,
  TERM_WITH_MANY_HITS,
  UNKNOWN_SPEECH_ID,
} from "./fixtures";
import {
  PAGE_SIZE,
  problem,
  searchResponse,
  speechWithMarkedTerm,
  suggestionOf,
  trendResponse,
  type TrendCount,
} from "./responses";

export interface Stub {
  path: string;
  when: Record<string, string>;
  status: number;
  body: unknown;
}

const SEARCH = "/v1/speeches/search";
const TREND = "/v1/trends";
const SUGGEST = "/v1/speakers/suggest";
const speechPath = (id: string) => `/v1/speeches/${id}`;

function answer(path: string, when: Stub["when"], body: unknown): Stub {
  return { path, when, status: 200, body };
}

function fail(path: string, when: Stub["when"], status: number, title: string): Stub {
  return { path, when, status, body: problem(status, title) };
}

const SPD_SPEECHES = [SPEECH_ABOUT_DIGITALISATION, EARLIER_SPEECH_OF_SAME_SPEAKER];
const LISTED_SPEECHES = [...SPEECHES_ABOUT_DIGITALISATION, ...BUDGET_SPEECHES];

const YEARS_WITH_TERM: TrendCount[] = [["2022", 1, 1], ["2023", 0, 0], ["2024", 0, 0], ["2025", 2, 2]];
const YEARS_OF_SPEAKER: TrendCount[] = [["2022", 1, 1], ["2023", 0, 0], ["2024", 0, 0], ["2025", 1, 1]];
const PERIODS_WITH_TERM: TrendCount[] = [["20", 1, 1], ["21", 2, 2]];

export const STUBS: Stub[] = [
  answer(SEARCH, { q: TERM }, searchResponse(SPEECHES_ABOUT_DIGITALISATION, { term: TERM })),
  answer(SEARCH, { q: TERM, faction: "SPD" }, searchResponse(SPD_SPEECHES, { term: TERM })),
  answer(
    SEARCH,
    { q: TERM, legislative_period: "20" },
    searchResponse([EARLIER_SPEECH_OF_SAME_SPEAKER], { term: TERM }),
  ),
  answer(SEARCH, { speaker: SPEAKER }, searchResponse(SPEECHES_OF_SPEAKER)),
  answer(SEARCH, { q: TERM_WITHOUT_HITS }, searchResponse([])),
  answer(
    SEARCH,
    { q: TERM_WITH_MANY_HITS },
    searchResponse(BUDGET_SPEECHES.slice(0, PAGE_SIZE), { total: BUDGET_SPEECHES.length }),
  ),
  answer(
    SEARCH,
    { q: TERM_WITH_MANY_HITS, page: "2" },
    searchResponse(BUDGET_SPEECHES.slice(PAGE_SIZE, 2 * PAGE_SIZE), { total: BUDGET_SPEECHES.length, page: 2 }),
  ),
  answer(SEARCH, { q: TERM_WITHOUT_TREND }, searchResponse([SPEECH_OF_OTHER_FACTION])),
  fail(SEARCH, { q: TERM_REJECTED_BY_API }, 400, "Bad Request"),
  fail(SEARCH, { q: TERM_WHILE_API_IS_DOWN }, 503, "Service Unavailable"),

  answer(TREND, { q: TERM }, trendResponse("year", YEARS_WITH_TERM)),
  answer(TREND, { q: TERM, bucket: "legislative_period" }, trendResponse("legislative_period", PERIODS_WITH_TERM)),
  answer(
    TREND,
    { q: TERM, bucket: "legislative_period", normalize: "true" },
    trendResponse("legislative_period", PERIODS_WITH_TERM, true),
  ),
  answer(TREND, { speaker: SPEAKER }, trendResponse("year", YEARS_OF_SPEAKER)),
  answer(
    TREND,
    { q: TERM_WITH_MANY_HITS },
    trendResponse("year", [["2026", BUDGET_SPEECH_COUNT, BUDGET_SPEECH_COUNT]]),
  ),
  answer(TREND, { q: TERM_WITHOUT_HITS }, trendResponse("year", [["2026", 0, BUDGET_SPEECH_COUNT]])),
  fail(TREND, { q: TERM_WITHOUT_TREND }, 503, "Service Unavailable"),

  answer(SUGGEST, { q: SPEAKER_NAME_PREFIX }, [suggestionOf(SPEECH_ABOUT_DIGITALISATION)]),
  answer(SUGGEST, { q: SPEAKER }, [suggestionOf(SPEECH_ABOUT_DIGITALISATION)]),

  ...LISTED_SPEECHES.map((speech) => answer(speechPath(speech.id), {}, speech)),
  answer(
    speechPath(SPEECH_ABOUT_DIGITALISATION.id),
    { q: TERM },
    speechWithMarkedTerm(SPEECH_ABOUT_DIGITALISATION, TERM),
  ),
  fail(speechPath(UNKNOWN_SPEECH_ID), {}, 404, "Not Found"),
];
