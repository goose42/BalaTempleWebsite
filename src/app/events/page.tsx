import type { Metadata } from "next";
import Link from "next/link";
import {
  PAST_EVENT_SUMMARY,
  RECURRING_TEMPLE_EVENTS,
  UPCOMING_EVENTS,
} from "@/data/events";
import { UI } from "@/i18n/dictionary";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedImage } from "@/components/LocalizedImage";
import { LocalizedNav } from "@/components/LocalizedNav";
import { DocumentTitle } from "@/components/DocumentTitle";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Navavarana Pooja, daily and monthly temple events, and upcoming festival schedule at Sri BalaTripuraSundari Temple.",
};

function formatEventDate(iso: string, locale: "en-IN" | "ta-IN") {
  return new Date(iso).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <DocumentTitle title={UI.nav.events} />
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          <LocalizedText value={UI.events.title} />
        </h1>
        <LocalizedNav
          label={UI.events.sectionsNav}
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#navavaranapooja"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.events.navavarana} />
          </a>
          <a
            href="#templeevents"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.events.templeEvents} />
          </a>
          <a
            href="#upcomingevents"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.events.upcomingEvents} />
          </a>
        </LocalizedNav>
      </header>

      {/* Navavarana Pooja Highlight */}
      <section id="navavaranapooja" className="anchor-offset py-12">
        <div className="grid items-center gap-8 rounded-lg border border-temple-border bg-temple-ice-light p-6 md:grid-cols-[260px_1fr]">
          <LocalizedImage
            src="/images/deities/bala-tripurasundari.jpg"
            alt={{
              en: "Pournami Navavarana Pooja",
              ta: "பௌர்ணமி நவாவரண பூஜை",
            }}
            className="mx-auto max-h-64 rounded-lg border border-temple-border object-cover shadow-sm"
          />
          <div>
            <h2 className="text-2xl font-semibold text-temple-navy">
              <LocalizedText value={UI.events.navavaranaTitle} />
            </h2>
            <p className="mt-2 text-lg font-medium text-temple-blue-mid">
              <LocalizedText value={UI.events.navavaranaSubtitle} />
            </p>
            <LocalizedText
              as="p"
              value={UI.events.navavaranaDescription}
              className="mt-3 text-sm leading-relaxed text-temple-slate"
            />
            <Link
              href="/newsroom/srividya-navavarana-pooja"
              className="mt-5 inline-block rounded bg-temple-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-temple-navy-dark"
            >
              <LocalizedText value={UI.events.readDetails} />
            </Link>
          </div>
        </div>
      </section>

      {/* Regular Temple Events */}
      <section
        id="templeevents"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <h2 className="text-2xl font-semibold text-temple-navy">
          <LocalizedText value={UI.events.templeEvents} />
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {RECURRING_TEMPLE_EVENTS.map((item) => (
            <li
              key={item.en}
              className="flex items-start gap-3 rounded-lg border border-temple-border/80 bg-white p-4 text-sm leading-relaxed text-temple-slate shadow-sm"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-temple-blue"
                aria-hidden="true"
              />
              <LocalizedText value={item} />
            </li>
          ))}
        </ul>
      </section>

      {/* Upcoming Events */}
      <section
        id="upcomingevents"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <h2 className="text-2xl font-semibold text-temple-navy">
          <LocalizedText value={UI.events.comingUp} />
        </h2>
        <div className="mt-6 rounded-lg border border-temple-border bg-temple-ice-light p-8 text-center">
          {UPCOMING_EVENTS.length === 0 ? (
            <div className="space-y-2">
              <p className="text-base font-medium text-temple-slate">
                <LocalizedText value={UI.events.noEvents} />
              </p>
              <LocalizedText
                as="p"
                value={UI.events.noEventsNote}
                className="text-xs text-temple-muted"
              />
            </div>
          ) : (
            <div className="grid gap-4 text-left md:grid-cols-2">
              {UPCOMING_EVENTS.map((ev) => (
                <article
                  key={ev.slug}
                  className="rounded-lg border border-temple-border bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-temple-navy">
                    <LocalizedText value={ev.title} />
                  </h3>
                  <p className="mt-1 text-xs text-temple-muted">
                    <LocalizedText
                      value={{
                        en: formatEventDate(ev.dateIso, "en-IN"),
                        ta: formatEventDate(ev.dateIso, "ta-IN"),
                      }}
                    />
                  </p>
                  <LocalizedText
                    as="p"
                    value={ev.description}
                    className="mt-2 text-sm text-temple-slate"
                  />
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Archived historical summary from legacy Wix Events */}
        <details className="mt-8 rounded-lg border border-temple-border bg-white p-5">
          <summary className="cursor-pointer text-sm font-semibold text-temple-navy">
            <LocalizedText value={UI.events.pastSummary} />
          </summary>
          <LocalizedText
            as="p"
            value={UI.events.pastNote}
            className="mt-2 text-xs text-temple-muted"
          />
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {PAST_EVENT_SUMMARY.map((item) => (
              <div
                key={item.name.en}
                className="flex items-center justify-between gap-2 rounded bg-temple-ice-light px-3 py-1.5"
              >
                <span className="text-temple-slate">
                  <LocalizedText value={item.name} />
                </span>
                <span className="font-mono text-xs font-semibold text-temple-navy">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </details>
      </section>
    </div>
  );
}
