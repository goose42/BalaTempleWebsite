import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ASHTOTRAM_NAMES, ASHTOTRAM_TITLE } from "@/data/ashtotram";
import {
  PAST_EVENT_SUMMARY,
  RECURRING_TEMPLE_EVENTS,
  UPCOMING_EVENTS,
} from "@/data/events";
import { GALLERY_ALBUMS } from "@/data/gallery";
import { KOTI_ARCHANA_AUDIO, KOTI_ARCHANA_DOCUMENTS } from "@/data/koti-archana";
import { BLOG_POSTS, getAllTags, getPostBySlug } from "@/data/posts";
import { NAV_ITEMS, SANNADHIS, TEMPLE_INFO } from "@/data/temple";
import type { Localized } from "@/i18n/types";

function publicAssetExists(assetPath: string): boolean {
  if (/^https?:\/\//.test(assetPath)) return true;
  return existsSync(resolve(process.cwd(), "public", assetPath.replace(/^\/+/, "")));
}

function isValidDate(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}

function expectLocalized(value: Localized) {
  expect(value.en.trim(), "missing English text").not.toBe("");
  expect(value.ta.trim(), "missing Tamil text").not.toBe("");
}

describe("newsroom data", () => {
  it("has unique, complete bilingual posts with existing images", () => {
    const slugs = BLOG_POSTS.map((post) => post.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    for (const post of BLOG_POSTS) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expectLocalized(post.title);
      expectLocalized(post.excerpt);
      expectLocalized(post.readTime);
      expect(post.paragraphs.length).toBeGreaterThan(0);
      for (const para of post.paragraphs) {
        expectLocalized(para);
      }
      expect(post.paragraphs.every((p) => p.en.trim().length > 0)).toBe(true);
      expect(post.tags.length).toBeGreaterThan(0);
      for (const postTag of post.tags) {
        expect(postTag.id).toMatch(/^[a-z0-9-]+$/);
        expectLocalized(postTag.label);
      }
      expect(post.legacyPath.startsWith("/single-post/")).toBe(true);
      expect(isValidDate(post.publishedAt)).toBe(true);
      expect(isValidDate(post.updatedAt)).toBe(true);
      if (post.image) {
        expect(publicAssetExists(post.image), `missing image ${post.image}`).toBe(true);
      }
    }
  });

  it("looks up posts by slug", () => {
    expect(getPostBySlug("sri-balavin-avataram")?.title.ta).toBe("ஸ்ரீ பாலாவின் அவதாரம்");
    expect(getPostBySlug("sri-balavin-avataram")?.title.en).toBe("Sri Bala's Avatar");
    expect(getPostBySlug("does-not-exist")).toBeUndefined();
  });

  it("computes sorted unique bilingual tag counts that match the post tags", () => {
    const tags = getAllTags();
    const tagIds = tags.map((t) => t.id);
    const totalTags = BLOG_POSTS.reduce((sum, post) => sum + post.tags.length, 0);

    expect(new Set(tagIds).size).toBe(tagIds.length);
    expect(tags.reduce((sum, t) => sum + t.count, 0)).toBe(totalTags);
    for (const t of tags) expectLocalized(t.label);
    expect(tagIds).toEqual(
      [...tagIds].sort((a, b) => {
        const la = tags.find((t) => t.id === a)!.label.en;
        const lb = tags.find((t) => t.id === b)!.label.en;
        return la.localeCompare(lb);
      }),
    );
    expect(tags.find((t) => t.id === "srividya")?.count).toBe(1);
    expect(tags.find((t) => t.id === "bala")?.count).toBe(1);
  });
});

describe("gallery data", () => {
  it("has unique album and item ids with existing local assets and bilingual text", () => {
    const albumIds = GALLERY_ALBUMS.map((album) => album.id);
    const itemIds = GALLERY_ALBUMS.flatMap((album) => album.items.map((item) => item.id));

    expect(new Set(albumIds).size).toBe(albumIds.length);
    expect(new Set(itemIds).size).toBe(itemIds.length);

    for (const album of GALLERY_ALBUMS) {
      expectLocalized(album.title);
      expect(album.items.length).toBeGreaterThan(0);
      for (const item of album.items) {
        expectLocalized(item.title);
        expectLocalized(item.alt);
        expect(publicAssetExists(item.src), `missing src ${item.src}`).toBe(true);
        if (item.poster) {
          expect(publicAssetExists(item.poster), `missing poster ${item.poster}`).toBe(true);
        }
        if (item.type === "youtube") {
          expect(item.youtubeUrl).toMatch(/^https:\/\//);
          expect(item.youtubeEmbedUrl).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
        }
      }
    }
  });
});

describe("temple data", () => {
  it("has unique navigation items and existing sannadhi images", () => {
    const hrefs = NAV_ITEMS.map((item) => item.href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(NAV_ITEMS.every((item) => item.href.startsWith("/"))).toBe(true);
    for (const item of NAV_ITEMS) expectLocalized(item.label);
    for (const sannadhi of SANNADHIS) {
      expect(publicAssetExists(sannadhi.image), `missing image ${sannadhi.image}`).toBe(true);
      expectLocalized(sannadhi.name);
      expectLocalized(sannadhi.subtitle);
      expectLocalized(sannadhi.alt);
    }
  });

  it("keeps the phone link consistent with the displayed phone number", () => {
    const digits = TEMPLE_INFO.phone.replace(/\D/g, "");
    expect(TEMPLE_INFO.phoneHref).toBe(`tel:+${digits}`);
  });
});

describe("events and koti archana data", () => {
  it("has complete bilingual upcoming events and positive archive counts", () => {
    const slugs = UPCOMING_EVENTS.map((event) => event.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const event of UPCOMING_EVENTS) {
      expect(isValidDate(event.dateIso)).toBe(true);
      if (event.endDateIso) {
        expect(Date.parse(event.endDateIso)).toBeGreaterThanOrEqual(Date.parse(event.dateIso));
      }
      expectLocalized(event.title);
      expectLocalized(event.description);
      expectLocalized(event.location);
      if (event.image) {
        expect(publicAssetExists(event.image), `missing image ${event.image}`).toBe(true);
      }
    }

    for (const item of PAST_EVENT_SUMMARY) {
      expectLocalized(item.name);
      expect(item.count).toBeGreaterThan(0);
    }
    expect(RECURRING_TEMPLE_EVENTS.length).toBeGreaterThan(0);
    for (const item of RECURRING_TEMPLE_EVENTS) expectLocalized(item);
  });

  it("has unique bilingual koti archana documents and valid optional asset paths", () => {
    const ids = KOTI_ARCHANA_DOCUMENTS.map((doc) => doc.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const doc of KOTI_ARCHANA_DOCUMENTS) {
      expectLocalized(doc.title);
      expectLocalized(doc.language);
      expectLocalized(doc.anchorLabel);
      if (doc.pdfPath) {
        expect(publicAssetExists(doc.pdfPath), `missing pdf ${doc.pdfPath}`).toBe(true);
      }
    }

    expectLocalized(KOTI_ARCHANA_AUDIO.title);
    if (KOTI_ARCHANA_AUDIO.audioPath) {
      expect(
        publicAssetExists(KOTI_ARCHANA_AUDIO.audioPath),
        `missing audio ${KOTI_ARCHANA_AUDIO.audioPath}`,
      ).toBe(true);
    }
  });
});

describe("ashtotram data", () => {
  it("contains the 108 bilingual names with a bilingual title", () => {
    expectLocalized(ASHTOTRAM_TITLE);
    expect(ASHTOTRAM_NAMES).toHaveLength(108);
    for (const name of ASHTOTRAM_NAMES) expectLocalized(name);
  });
});
