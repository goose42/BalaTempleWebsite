import { expect, test } from "@playwright/test";

const redirects = [
  ["/events-page", "/events"],
  ["/events-1/any-event", "/events"],
  ["/single-post/2018/02/25/example", "/newsroom"],
];

test.describe("Render routing and headers", () => {
  for (const [source, destination] of redirects) {
    test(`${source} redirects to ${destination}`, async ({ request }) => {
      const response = await request.get(source, { maxRedirects: 0 });

      expect(response.status()).toBe(301);
      const location = response.headers()["location"] ?? "";
      expect(location).toMatch(new RegExp(`${destination.replace(/\//g, "\\/")}$`));
    });
  }

  test("sends security headers on every response", async ({ request }) => {
    const response = await request.get("/", { maxRedirects: 0 });

    expect(response.headers()["x-content-type-options"]).toBe("nosniff");
    expect(response.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  });

  test("serves Next static assets with immutable cache headers", async ({ page, request }) => {
    await page.goto("/");
    const scriptPath = await page
      .locator('script[src^="/_next/static/"]')
      .first()
      .getAttribute("src");

    expect(scriptPath).toBeTruthy();
    const response = await request.get(scriptPath!);
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toContain("max-age=31536000");
    expect(response.headers()["cache-control"]).toContain("immutable");
  });

  test("serves robots.txt and sitemap.xml", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Sitemap: https://www.balatemple.com/sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("https://www.balatemple.com/newsroom/sri-balavin-avataram");
  });
});
