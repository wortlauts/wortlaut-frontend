import { expect, test } from "@playwright/test";
import { SPEECH_ABOUT_DIGITALISATION, SPEAKER, TERM, UNKNOWN_SPEECH_ID } from "../support/fixtures";

test("a hit leads to the speech with the search term marked", async ({ page }) => {
  await page.goto(`/search?q=${TERM}`);

  await page.getByRole("link", { name: `${SPEAKER} (SPD)` }).first().click();

  await expect(page).toHaveURL(`/speeches/${SPEECH_ABOUT_DIGITALISATION.id}?q=${TERM}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(SPEAKER);
  await expect(page.getByRole("article").locator("mark")).toHaveText(TERM);
});

test("the speech shows its reactions and links to the protocol", async ({ page }) => {
  await page.goto(`/speeches/${SPEECH_ABOUT_DIGITALISATION.id}`);

  const reactions = page.getByRole("region", { name: "Reaktionen im Saal" });
  await expect(reactions).toContainText("Beifall – SPD");
  await expect(reactions).toContainText("Zwischenruf – Max Frager [AfD]: Das stimmt nicht!");
  await expect(page.getByRole("link", { name: /Plenarprotokoll des Deutschen Bundestags/ })).toHaveAttribute(
    "href",
    SPEECH_ABOUT_DIGITALISATION.source_url,
  );
});

test("an unknown speech leads to the not found page", async ({ page }) => {
  const response = await page.goto(`/speeches/${UNKNOWN_SPEECH_ID}`);

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Seite nicht gefunden" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Zur Suche" })).toBeVisible();
});
