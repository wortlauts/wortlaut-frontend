import { FAKE_API_URL } from "./addresses";
import { createFakeApi } from "./fakeApi";

export default async function startFakeApi() {
  const { server, unmatchedRequests } = createFakeApi();
  await new Promise<void>((resolve) => server.listen(Number(new URL(FAKE_API_URL).port), resolve));

  return async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (unmatchedRequests.length > 0) {
      throw new Error(`The app sent requests that no stub answers:\n${[...new Set(unmatchedRequests)].join("\n")}`);
    }
  };
}
