import type { Metadata } from "next";
import Link from "next/link";
import {
  PAST_EVENT_SUMMARY,
  RECURRING_TEMPLE_EVENTS,
  UPCOMING_EVENTS,
} from "@/data/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Navavarana Pooja, daily and monthly temple events, and upcoming festival schedule at Sri BalaTripuraSundari Temple.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          Key Events at the Temple
        </h1>
        <nav
          aria-label="Events sections"
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#navavaranapooja"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Navavarana Pooja
          </a>
          <a
            href="#templeevents"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Temple Events
          </a>
          <a
            href="#upcomingevents"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Upcoming Events
          </a>
        </nav>
      </header>

      {/* Navavarana Pooja Highlight */}
      <section id="navavaranapooja" className="anchor-offset py-12">
        <div className="grid items-center gap-8 rounded-lg border border-temple-border bg-temple-ice-light p-6 md:grid-cols-[260px_1fr]">
          <img
            src="/images/deities/bala-tripurasundari.jpg"
            alt="Pournami Navavarana Pooja"
            className="mx-auto max-h-64 rounded-lg border border-temple-border object-cover shadow-sm"
          />
          <div>
            <h2 className="text-2xl font-semibold text-temple-navy">
              Pournami Navavarana Pooja
            </h2>
            <p className="mt-2 text-lg font-medium text-temple-blue-mid">
              ஸ்ரீவித்யா நவாவர்ண பூஜை
            </p>
            <p className="mt-3 text-sm leading-relaxed text-temple-slate">
              Conducted on every Pournami day by Sri K.M. Subramanian (Adyar). Read
              the full Tamil write-up explaining the significance of Sri Vidya
              Navavarana Pooja in the Newsroom.
            </p>
            <Link
              href="/newsroom/srividya-navavarana-pooja"
              className="mt-5 inline-block rounded bg-temple-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-temple-navy-dark"
            >
              Read Details
            </Link>
          </div>
        </div>
      </section>

      {/* Regular Temple Events */}
      <section
        id="templeevents"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <h2 className="text-2xl font-semibold text-temple-navy">Temple Events</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {RECURRING_TEMPLE_EVENTS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg border border-temple-border/80 bg-white p-4 text-sm leading-relaxed text-temple-slate shadow-sm"
            >
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-temple-blue"
                aria-hidden="true"
              />
              <span>{item}</span>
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
          Events Coming Up
        </h2>
        <div className="mt-6 rounded-lg border border-temple-border bg-temple-ice-light p-8 text-center">
          {UPCOMING_EVENTS.length === 0 ? (
            <div className="space-y-2">
              <p className="text-base font-medium text-temple-slate">
                No events at the moment
              </p>
              <p className="text-xs text-temple-muted">
                Live RSVP confirmations &amp; an admin calendar editor can be added in a
                follow-up update.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 text-left md:grid-cols-2">
              {UPCOMING_EVENTS.map((ev) => (
                <article
                  key={ev.slug}
                  className="rounded-lg border border-temple-border bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-temple-navy">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs text-temple-muted">
                    {new Date(ev.dateIso).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Kolkata",
                    })}
                  </p>
                  <p className="mt-2 text-sm text-temple-slate">{ev.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Archived historical summary from legacy Wix Events */}
        <details className="mt-8 rounded-lg border border-temple-border bg-white p-5">
          <summary className="cursor-pointer text-sm font-semibold text-temple-navy">
            Past Events Archive Summary (66 events from April 2022 – September 2024)
          </summary>
          <p className="mt-2 text-xs text-temple-muted">
            Migrated summary of the free-RSVP event categories previously listed in Wix
            Events:
          </p>
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {PAST_EVENT_SUMMARY.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded bg-temple-ice-light px-3 py-1.5"
              >
                <span className="text-temple-slate">{item.name}</span>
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
