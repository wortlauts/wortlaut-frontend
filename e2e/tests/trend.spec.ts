import { expect, test } from "@playwright/test";
import { SPEAKER, TERM, TERM_WITHOUT_TREND } from "../support/fixtures";

test("the trend chart counts the speeches with the term per year", async ({ page }) => {
  await page.goto(`/search?q=${TERM}`);

  const chart = page.getByRole("img", { name: `Reden mit „${TERM}“ pro Jahr` });
  await expect(chart).toBeVisible();
  await expect(chart.getByText("2022: 1")).toBeAttached();
  await expect(chart.getByText("2025: 2")).toBeAttached();
});

test("the trend can be switched to legislative periods and to shares", async ({ page }) => {
  await page.goto(`/search?q=${TERM}`);

  await page.getByRole("link", { name: "pro Wahlperiode" }).click();
  await expect(page).toHaveURL(`/search?q=${TERM}&bucket=legislative_period`);
  await expect(page.getByRole("img", { name: `Reden mit „${TERM}“ pro Wahlperiode` })).toBeVisible();

  await page.getByRole("link", { name: "Anteil" }).click();
  await expect(page).toHaveURL(`/search?q=${TERM}&bucket=legislative_period&normalize=true`);
  await expect(page.getByText("Anteil der Reden mit dem Begriff an allen Reden im Zeitraum.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Anteil" })).toHaveAttribute("aria-current", "true");
});

test("a search by speaker only shows the speeches of that speaker without a share toggle", async ({ page }) => {
  await page.goto(`/search?speaker=${encodeURIComponent(SPEAKER)}`);

  await expect(page.getByText(`Anzahl der Reden von „${SPEAKER}“.`)).toBeVisible();
  await expect(page.getByRole("img", { name: `Reden von ${SPEAKER} pro Jahr` })).toBeVisible();
  await expect(page.getByRole("link", { name: "Anteil" })).toHaveCount(0);
});

test("the hits stay usable when the trend is not available", async ({ page }) => {
  await page.goto(`/search?q=${TERM_WITHOUT_TREND}`);

  await expect(page.getByText("Der Verlauf ist gerade nicht verfügbar.")).toBeVisible();
  await expect(page.getByRole("article")).toBeVisible();
});
