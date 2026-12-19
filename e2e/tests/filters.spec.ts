import { expect, test } from "@playwright/test";
import { SPEECHES_ABOUT_DIGITALISATION, TERM } from "../support/fixtures";

test("selecting a faction narrows the hits and selecting it again removes the filter", async ({ page }) => {
  await page.goto(`/search?q=${TERM}`);
  const factions = page.getByRole("region", { name: "Fraktion" });

  await factions.getByRole("link", { name: /^SPD/ }).click();

  await expect(page).toHaveURL(`/search?q=${TERM}&faction=SPD`);
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(factions.getByRole("link", { name: /^SPD/ })).toHaveAttribute("aria-current", "true");

  await factions.getByRole("link", { name: /^SPD/ }).click();

  await expect(page).toHaveURL(`/search?q=${TERM}`);
  await expect(page.getByRole("article")).toHaveCount(SPEECHES_ABOUT_DIGITALISATION.length);
});

test("the legislative period can be selected as a filter", async ({ page }) => {
  await page.goto(`/search?q=${TERM}`);

  await page.getByRole("region", { name: "Wahlperiode" }).getByRole("link", { name: /^Wahlperiode 20/ }).click();

  await expect(page).toHaveURL(`/search?q=${TERM}&legislative_period=20`);
  await expect(page.getByRole("article")).toHaveCount(1);
});
