import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TempleEvent } from "@/data/events";
import { buildIcsContent } from "@/lib/ics";

const baseEvent: TempleEvent = {
  slug: "sample-pooja",
  title: { en: "Sample Pooja", ta: "மாதிரி பூஜை" },
  dateIso: "2026-10-15T09:00:00+05:30",
  description: {
    en: "Morning pooja at the temple",
    ta: "ஆலயத்தில் காலை பூஜை",
  },
  location: {
    en: "Sri BalaTripuraSundari Temple",
    ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம்",
  },
};

describe("buildIcsContent", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-02T03:04:05.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("builds a valid single-event calendar with UTC timestamps", () => {
    const ics = buildIcsContent(baseEvent);

    expect(ics.split("\r\n")).toEqual([
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sri BalaTripuraSundari Temple//balatemple.com//EN",
      "BEGIN:VEVENT",
      "UID:sample-pooja@balatemple.com",
      "DTSTAMP:20260102T030405Z",
      "DTSTART:20261015T033000Z",
      "DTEND:20261015T043000Z",
      "SUMMARY:Sample Pooja",
      "DESCRIPTION:Morning pooja at the temple",
      "LOCATION:Sri BalaTripuraSundari Temple",
      "END:VEVENT",
      "END:VCALENDAR",
    ]);
    expect(ics).not.toMatch(/(?<!\r)\n/);
  });

  it("uses an explicit end date when provided", () => {
    const ics = buildIcsContent({
      ...baseEvent,
      endDateIso: "2026-10-15T12:30:00+05:30",
    });

    expect(ics).toContain("DTSTART:20261015T033000Z");
    expect(ics).toContain("DTEND:20261015T070000Z");
  });

  it("escapes backslashes, semicolons, commas, and newlines in text fields", () => {
    const ics = buildIcsContent({
      ...baseEvent,
      title: {
        en: "Puja; Darshan, Special\\Path\nNext",
        ta: "பூஜை; தரிசனம்",
      },
      description: {
        en: "Line one\nLine two, with; punctuation\\",
        ta: "வரி ஒன்று\nவரி இரண்டு",
      },
      location: {
        en: "Hall, First Floor; Main\nTemple",
        ta: "மண்டபம், முதல் தளம்; பிரதான ஆலயம்",
      },
    });

    expect(ics).toContain("SUMMARY:Puja\\; Darshan\\, Special\\\\Path\\nNext");
    expect(ics).toContain("DESCRIPTION:Line one\\nLine two\\, with\\; punctuation\\\\");
    expect(ics).toContain("LOCATION:Hall\\, First Floor\\; Main\\nTemple");
  });
});
