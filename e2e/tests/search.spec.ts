import { expect, test } from "@playwright/test";
import {
  BUDGET_SPEECH_COUNT,
  SPEAKER,
  SPEAKER_NAME_PREFIX,
  SPEECHES_ABOUT_DIGITALISATION,
  TERM,
  TERM_WITHOUT_HITS,
  TERM_WITH_MANY_HITS,
} from "../support/fixtures";
import { PAGE_SIZE } from "../support/responses";

const PAGE_COUNT = Math.ceil(BUDGET_SPEECH_COUNT / PAGE_SIZE);

test("a search from the start page lists the speeches with the term marked", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("searchbox", { name: "Suchbegriff" }).fill(TERM);
  await page.getByRole("button", { name: "Suchen" }).click();

  await expect(page).toHaveURL(`/search?q=${TERM}`);
  await expect(page.getByText(`${SPEECHES_ABOUT_DIGITALISATION.length} Reden`)).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(SPEECHES_ABOUT_DIGITALISATION.length);
  await expect(page.getByRole("article").first().locator("mark")).toHaveText(TERM);
});

test("default and invalid parameters are removed from the address", async ({ page }) => {
  await page.goto(`/search?q=${TERM}&mode=stem&sort=relevance&from=morgen`);

  await expect(page).toHaveURL(`/search?q=${TERM}`);
  await expect(page.getByRole("article")).toHaveCount(SPEECHES_ABOUT_DIGITALISATION.length);
});

test("a search without hits offers to reset the filters", async ({ page }) => {
  await page.goto(`/search?q=${TERM_WITHOUT_HITS}&faction=SPD`);

  await expect(page.getByText("Keine Reden gefunden.")).toBeVisible();
  await page.getByRole("link", { name: "Filter zurücksetzen" }).click();

  await expect(page).toHaveURL(`/search?q=${TERM_WITHOUT_HITS}`);
});

test("a search by speaker only shows the beginning of each speech", async ({ page }) => {
  await page.goto(`/search?speaker=${encodeURIComponent(SPEAKER)}`);

  const excerpt = page.getByRole("article").first().getByRole("listitem");
  await expect(excerpt).toContainText("Die Digitalisierung der Verwaltung ist ein zentrales Thema.");
  await expect(excerpt).not.toContainText("…Die");
  await expect(page.locator("mark")).toHaveCount(0);
});

test("long result lists are split into pages", async ({ page }) => {
  await page.goto(`/search?q=${TERM_WITH_MANY_HITS}`);
  await expect(page.getByText(`${BUDGET_SPEECH_COUNT} Reden · Seite 1 von ${PAGE_COUNT}`)).toBeVisible();

  await page.getByRole("navigation", { name: "Seiten" }).getByRole("link", { name: "Weiter" }).click();

  await expect(page).toHaveURL(`/search?q=${TERM_WITH_MANY_HITS}&page=2`);
  await expect(page.getByText(`${BUDGET_SPEECH_COUNT} Reden · Seite 2 von ${PAGE_COUNT}`)).toBeVisible();
  await expect(page.getByRole("link", { name: "2", exact: true })).toHaveAttribute("aria-current", "page");
});

test("the advanced search stays open when it is in use", async ({ page }) => {
  await page.goto(`/search?q=${TERM}&mode=phrase`);

  await expect(page.getByLabel("Suchart")).toHaveValue("phrase");
  await expect(page.getByLabel("Suchart")).toBeVisible();
});

test("the speaker field suggests names while typing", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Erweiterte Suche").click();

  await page.getByLabel("Rednerin oder Redner").fill(SPEAKER_NAME_PREFIX);

  await expect(page.locator("datalist option")).toHaveAttribute("value", SPEAKER);
});
