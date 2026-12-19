import { expect, test } from "@playwright/test";
import { TERM_REJECTED_BY_API, TERM_WHILE_API_IS_DOWN } from "../support/fixtures";

test("a search the API rejects is explained in German", async ({ page }) => {
  await page.goto(`/search?q=${encodeURIComponent(TERM_REJECTED_BY_API)}`);

  const message = "Die Suche konnte so nicht ausgeführt werden. Bitte prüfe deine Angaben.";

  await expect(page.getByRole("alert").filter({ hasText: message })).toBeVisible();
});

test("an unreachable API shows the error page with a retry button", async ({ page }) => {
  await page.goto(`/search?q=${TERM_WHILE_API_IS_DOWN}`);

  await expect(page.getByRole("heading", { name: "Das hat gerade nicht geklappt" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Erneut versuchen" })).toBeVisible();
});
