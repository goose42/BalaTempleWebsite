import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about-temple",
  "/koti-archana",
  "/events",
  "/gallery",
  "/newsroom",
  "/contact-us",
  "/newsroom/sri-balavin-avataram",
  "/newsroom/srividya-navavarana-pooja",
  "/newsroom/sri-km-subramanian-sugavanam",
];

test.describe("page smoke tests", () => {
  for (const route of routes) {
    test(`${route} renders successfully`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.locator("main#main-content")).toBeVisible();
      await expect(page.locator("#site-footer")).toBeVisible();
      await expect(page).toHaveTitle(/balatemple|Sri Bala|Tripura Sundari|Gallery|Newsroom|Contact|Events|Koti|About/i);
    });
  }

  test("desktop navigation links to each main section", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });

    await nav.getByRole("link", { name: "Gallery" }).click();
    await expect(page).toHaveURL(/\/gallery$/);
    await expect(page.getByRole("heading", { name: "Gallery", level: 1 })).toBeVisible();
  });

  test("home page exposes primary calls to action", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Sri BalaTripuraSundari Temple", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Sri Bala's Avatar" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Saikrithi Sangraha e-Book/i })).toBeVisible();
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens the drawer and navigates via a menu link", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Gallery" }).click();

    await expect(page).toHaveURL(/\/gallery$/);
    await expect(page.getByRole("heading", { name: "Gallery", level: 1 })).toBeVisible();
  });
});
