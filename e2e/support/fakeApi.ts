import { createServer, type Server, type ServerResponse } from "node:http";
import { STUBS, type Stub } from "./stubs";

const NO_STUB_STATUS = 501;

function specificity(stub: Stub): number {
  return Object.keys(stub.when).length;
}

function findStub(path: string, params: URLSearchParams): Stub | undefined {
  return STUBS.filter(
    (stub) => stub.path === path && Object.entries(stub.when).every(([name, value]) => params.get(name) === value),
  ).sort((a, b) => specificity(b) - specificity(a))[0];
}

function send(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, { "content-type": status >= 400 ? "application/problem+json" : "application/json" });
  response.end(JSON.stringify(body));
}

export interface FakeApi {
  server: Server;
  unmatchedRequests: string[];
}

export function createFakeApi(): FakeApi {
  const unmatchedRequests: string[] = [];
  const server = createServer((request, response) => {
    const { pathname, searchParams } = new URL(request.url ?? "/", "http://fake-api");
    const stub = findStub(pathname, searchParams);
    if (stub) {
      return send(response, stub.status, stub.body);
    }
    unmatchedRequests.push(`${request.method} ${request.url}`);
    send(response, NO_STUB_STATUS, { title: "No stub for this request", status: NO_STUB_STATUS });
  });
  return { server, unmatchedRequests };
}
