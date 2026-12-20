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

test.describe("language toggle", () => {
  test("switches the whole home page between English and Tamil instantly and persists", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("data-lang", "en");
    await expect(page.getByRole("button", { name: "English" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByRole("button", { name: "Tamil" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    await expect(page.locator('[data-lang-text="ta"]:visible')).toHaveCount(0);
    // Only the English flyer is shown in English mode.
    await expect(page.locator('img[src*="dasara-2025-en"]')).toBeVisible();
    await expect(page.locator('img[src*="dasara-2025-ta"]')).toBeHidden();

    await page.getByRole("button", { name: "Tamil" }).click();

    await expect(page.locator("html")).toHaveAttribute("data-lang", "ta");
    await expect(page.locator("html")).toHaveAttribute("lang", "ta");
    await expect(page.locator('[data-lang-text="en"]:visible')).toHaveCount(0);
    await expect(page).toHaveTitle(/ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம்/);
    // The flyer switches to the Tamil one.
    await expect(page.locator('img[src*="dasara-2025-ta"]')).toBeVisible();
    await expect(page.locator('img[src*="dasara-2025-en"]')).toBeHidden();
    await expect(
      page.getByRole("heading", {
        name: "அருள்மிகு ஸ்ரீ பாலாத்ரிபுரஸுந்தரி ஆலயம்",
        level: 1,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "ஸ்ரீ பாலாவின் அவதாரம்" }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "ஆங்கிலம்" }),
    ).toHaveAttribute("aria-pressed", "false");

    // Persists across reloads so the preference follows the visitor.
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-lang", "ta");
    await expect(page.locator('[data-lang-text="en"]:visible')).toHaveCount(0);

    await page.getByRole("button", { name: "ஆங்கிலம்" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-lang", "en");
    await expect(page.locator('[data-lang-text="ta"]:visible')).toHaveCount(0);
    await expect(page).toHaveTitle(/Tripura Sundari/);
  });

  test("every route shows only one language at a time", async ({ page }) => {
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => localStorage.setItem("balatemple-lang", "en"));
      await page.reload();

      await expect(page.locator("html"), `${route} default`).toHaveAttribute(
        "data-lang",
        "en",
      );
      await expect(
        page.locator('[data-lang-text="ta"]:visible'),
        `${route} has visible Tamil text in English mode`,
      ).toHaveCount(0);

      await page.getByRole("button", { name: "Tamil" }).first().click();
      await expect(page.locator("html"), `${route} toggled`).toHaveAttribute(
        "data-lang",
        "ta",
      );
      await expect(
        page.locator('[data-lang-text="en"]:visible'),
        `${route} has visible English text in Tamil mode`,
      ).toHaveCount(0);
    }
  });

  test.describe("mobile", () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test("toggle is available in the header, fits, and drives the drawer", async ({
      page,
    }) => {
      await page.goto("/");

      const headerToggle = page
        .locator("header")
        .getByTestId("language-toggle")
        .first();
      await expect(headerToggle).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);

      await headerToggle.getByRole("button", { name: "Tamil" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-lang", "ta");

      await page.getByRole("button", { name: "மெனுவைத் திற" }).click();
      const drawer = page.locator("#mobile-nav-drawer");
      await expect(drawer).toBeVisible();
      await expect(drawer.getByTestId("language-toggle")).toBeVisible();

      await drawer.getByRole("link", { name: "படத்தொகுப்பு" }).click();
      await expect(page).toHaveURL(/\/gallery$/);
      await expect(
        page.getByRole("heading", { name: "படத்தொகுப்பு", level: 1 }),
      ).toBeVisible();

      const galleryOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(galleryOverflow).toBeLessThanOrEqual(1);

      await page
        .locator("header")
        .getByTestId("language-toggle")
        .first()
        .getByRole("button", { name: "ஆங்கிலம்" })
        .click();
      await expect(
        page.getByRole("heading", { name: "Gallery", level: 1 }),
      ).toBeVisible();
    });
  });

  test("no horizontal overflow on desktop at mobile breakpoints in Tamil", async ({
    page,
  }) => {
    for (const width of [390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(route);
        await page.evaluate(() => localStorage.setItem("balatemple-lang", "ta"));
        await page.reload();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(
          overflow,
          `${route} overflows at ${width}px in Tamil`,
        ).toBeLessThanOrEqual(1);
      }
    }
  });
});
