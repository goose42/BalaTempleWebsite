import { expect, test } from "@playwright/test";

test.describe("gallery page", () => {
  test("filters albums by tab and restores all albums", async ({ page }) => {
    await page.goto("/gallery");

    const navaratriTab = page.getByRole("tab", { name: "Navaratri 2018", exact: true });
    await navaratriTab.click();
    await expect(navaratriTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "Navaratri 2018", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "File Photos" })).toHaveCount(0);

    const allTab = page.getByRole("tab", { name: "All Albums", exact: true });
    await allTab.click();
    await expect(allTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { name: "File Photos" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Fourth Anniversary Celebration" })).toBeVisible();
  });

  test("opens the lightbox, navigates items, and closes it", async ({ page }) => {
    await page.goto("/gallery");

    await page.locator("figure button").first().click();

    const dialog = page.locator("dialog.lightbox-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("#lightbox-title")).toHaveText("Kumkuma Kappu 15 Apr 2022");

    await dialog.getByRole("button", { name: "Next item" }).click();
    await expect(dialog.locator("#lightbox-title")).toHaveText("Adi Velli Alangaram 2020 (Video)");
    await expect(dialog.locator("iframe")).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/3B2g9VBN6VI",
    );

    await dialog.getByRole("button", { name: "Close lightbox" }).click();
    await expect(dialog).not.toBeVisible();
  });

  test("shows pending-asset badges for Wix videos still to be exported", async ({ page }) => {
    await page.goto("/gallery");

    await page.getByRole("tab", { name: "File Photos", exact: true }).click();
    await expect(page.getByText("<TO BE ADDED>").first()).toBeVisible();
  });
});
