import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { BLOG_POSTS } from "@/data/posts";

describe("sitemap", () => {
  it("includes all static routes and every newsroom post", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    const staticRoutes = [
      "",
      "/about-temple",
      "/koti-archana",
      "/events",
      "/gallery",
      "/newsroom",
      "/contact-us",
    ];

    expect(entries).toHaveLength(staticRoutes.length + BLOG_POSTS.length);
    expect(new Set(urls).size).toBe(urls.length);

    for (const route of staticRoutes) {
      expect(urls).toContain(`https://www.balatemple.com${route}`);
    }
    for (const post of BLOG_POSTS) {
      expect(urls).toContain(`https://www.balatemple.com/newsroom/${post.slug}`);
    }
    for (const entry of entries) {
      expect(entry.url.startsWith("https://www.balatemple.com")).toBe(true);
      expect(entry.lastModified).toBeInstanceOf(Date);
      expect(Number.isNaN((entry.lastModified as Date).getTime())).toBe(false);
    }
  });
});

describe("robots", () => {
  it("allows all crawlers and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
      },
      sitemap: "https://www.balatemple.com/sitemap.xml",
    });
  });
});
