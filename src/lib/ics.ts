import type { TempleEvent } from "@/data/events";
import type { Lang } from "@/i18n/types";

function toIcsDate(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export function buildIcsContent(event: TempleEvent, lang: Lang = "en"): string {
  const start = toIcsDate(event.dateIso);
  const end = event.endDateIso
    ? toIcsDate(event.endDateIso)
    : toIcsDate(new Date(new Date(event.dateIso).getTime() + 60 * 60 * 1000).toISOString());

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sri BalaTripuraSundari Temple//balatemple.com//EN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@balatemple.com`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(event.title[lang])}`,
    `DESCRIPTION:${escapeIcsText(event.description[lang])}`,
    `LOCATION:${escapeIcsText(event.location[lang])}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
