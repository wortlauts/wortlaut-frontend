import { expect, test, type Page } from "@playwright/test";
import { SPEECH_ABOUT_DIGITALISATION } from "../support/fixtures";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

const QUOTED_SENTENCE = "Wir brauchen eine soziale Marktwirtschaft.";

async function clipboardTextWithUnixLineBreaks(page: Page): Promise<string> {
  const text = await page.evaluate(() => navigator.clipboard.readText());
  return text.replaceAll("\r\n", "\n");
}

test("a marked passage is copied as a quote with its source", async ({ page }) => {
  await page.goto(`/speeches/${SPEECH_ABOUT_DIGITALISATION.id}`);

  await page.getByRole("article").locator("p", { hasText: QUOTED_SENTENCE }).click({ clickCount: 3 });
  await page.getByRole("button", { name: "Zitat kopieren" }).click();

  await expect(page.getByRole("status")).toHaveText("Zitat kopiert.");
  expect(await clipboardTextWithUnixLineBreaks(page)).toBe(
    [
      `„${SPEECH_ABOUT_DIGITALISATION.text}“`,
      "Anna Muster (SPD), Deutscher Bundestag, 14.11.2025, Plenarprotokoll 21/10",
      SPEECH_ABOUT_DIGITALISATION.source_url,
    ].join("\n"),
  );
});

test("copying without a marked passage asks to mark one first", async ({ page }) => {
  await page.goto(`/speeches/${SPEECH_ABOUT_DIGITALISATION.id}`);

  await page.getByRole("button", { name: "Zitat kopieren" }).click();

  await expect(page.getByRole("status")).toHaveText("Erst eine Stelle im Text markieren.");
});
