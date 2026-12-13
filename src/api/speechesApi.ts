import createClient from "openapi-fetch";
import { ApiError } from "./apiError";
import { DEFAULT_API_URL } from "./config";
import type { paths } from "./schema";
import type { SearchResponse, SpeechDetail, TrendResponse } from "./types";

const client = createClient<paths>({
  baseUrl: process.env.API_URL ?? DEFAULT_API_URL,
});

type SearchParams = NonNullable<
  paths["/v1/speeches/search"]["get"]["parameters"]["query"]
>;
type SpeechSearch = NonNullable<paths["/v1/speeches/{id}"]["get"]["parameters"]["query"]>;
type TrendParams = NonNullable<paths["/v1/trends"]["get"]["parameters"]["query"]>;

interface ApiResult<T> {
  data?: T;
  response: Response;
}

function unwrap<T>({ data, response }: ApiResult<T>): T {
  if (data === undefined) {
    throw new ApiError(response.status, `The API answered with status ${response.status}.`);
  }
  return data;
}

export async function searchSpeeches(query: SearchParams): Promise<SearchResponse> {
  return unwrap(await client.GET("/v1/speeches/search", { params: { query } }));
}

export async function getTrend(query: TrendParams): Promise<TrendResponse> {
  return unwrap(await client.GET("/v1/trends", { params: { query } }));
}

export async function getSpeech(id: string, search: SpeechSearch = {}): Promise<SpeechDetail | null> {
  const result = await client.GET("/v1/speeches/{id}", { params: { path: { id }, query: search } });
  return result.response.status === 404 ? null : unwrap(result);
}
