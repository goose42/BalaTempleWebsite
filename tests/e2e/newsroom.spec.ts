import { expect, test } from "@playwright/test";

test.describe("newsroom page", () => {
  test("filters posts by tag and clears the filter", async ({ page }) => {
    await page.goto("/newsroom");

    await expect(page.locator("main article")).toHaveCount(3);

    const tagSection = page.locator("aside section", {
      has: page.getByRole("heading", { name: "Search By Tags" }),
    });
    await tagSection.getByRole("button", { name: /Srividya \(1\)/ }).click();

    await expect(page.getByText("Filtering by tag:")).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { name: "Sri Vidya Navavarana Pooja" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Clear filter" }).click();
    await expect(page.locator("main article")).toHaveCount(3);
    await expect(page.getByText("Filtering by tag:")).toHaveCount(0);
  });

  test("opens an article and returns to the newsroom", async ({ page }) => {
    await page.goto("/newsroom");

    await page.locator("main article").first().getByRole("link", { name: "Read Article →" }).click();

    await expect(page).toHaveURL(/\/newsroom\/sri-balavin-avataram$/);
    await expect(page.getByRole("heading", { name: "Sri Bala's Avatar", level: 1 })).toBeVisible();
    await expect(page.locator("article p").first()).toBeVisible();

    await page.getByRole("link", { name: "← Back to Newsroom" }).click();
    await expect(page).toHaveURL(/\/newsroom$/);
  });
});
