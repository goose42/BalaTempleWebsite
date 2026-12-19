import Link from "next/link";
import { DYANA_SLOGA, TEMPLE_INFO } from "@/data/temple";
import { UPCOMING_EVENTS } from "@/data/events";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-temple-navy-dark text-white">
        <img
          src="/images/home-hero.jpg"
          alt="Sri BalaTripuraSundari Temple"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-temple-ice">
            Welcome to
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            {TEMPLE_INFO.nameEn}
          </h1>
          <p className="mt-3 text-xl font-medium text-temple-ice sm:text-2xl">
            {TEMPLE_INFO.nameTa}
          </p>

          {/* Temple Timings Card */}
          <div className="mx-auto mt-8 inline-block rounded-lg border border-white/25 bg-temple-navy-dark/75 px-6 py-4 backdrop-blur-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-temple-ice">
              Temple Timing
            </h2>
            <div className="mt-2 space-y-1 text-sm sm:text-base">
              <p>
                <span className="font-semibold">{TEMPLE_INFO.timings.morningLabel}:</span>{" "}
                {TEMPLE_INFO.timings.morning}
              </p>
              <p>
                <span className="font-semibold">{TEMPLE_INFO.timings.eveningLabel}:</span>{" "}
                {TEMPLE_INFO.timings.evening}
              </p>
            </div>
          </div>

          {/* Quick action buttons matching live homepage */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#dyanasloga"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Dyana Sloga
            </a>
            <Link
              href="/newsroom/sri-balavin-avataram"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              ஸ்ரீ பாலாவின் அவதாரம்
            </Link>
            <a
              href={TEMPLE_INFO.links.saikrithiEbook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-temple-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-temple-blue-mid"
            >
              Saikrithi Sangraha e-Book
            </a>
            <a
              href="#upcomingevents"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              Upcoming Events
            </a>
          </div>
        </div>
      </section>

      {/* Festival Invitation Flyers (Dasara 2025 EN & TA from live homepage) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-temple-navy">
            Dasara 2025 Invitation Flyers
          </h2>
          <p className="mt-1 text-xs text-temple-muted">
            Note: Flyer images are mirrored from the current live Wix site. Confirm updated
            festival notices and official bank/UPI details in follow-up updates.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
            <img
              src="/images/flyers/dasara-2025-en.jpg"
              alt="Dasara 2025 Invitation Flyer (English)"
              loading="lazy"
              className="w-full object-contain"
            />
            <figcaption className="px-4 py-2 text-center text-sm font-medium text-temple-navy">
              Dasara 2025 Invitation (English)
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
            <img
              src="/images/flyers/dasara-2025-ta.jpg"
              alt="தசரா 2025 ஆண்டு விழா அழைப்பிதழ் (தமிழ்)"
              loading="lazy"
              className="w-full object-contain"
            />
            <figcaption className="px-4 py-2 text-center text-sm font-medium text-temple-navy">
              தசரா 2025 ஆண்டு விழா அழைப்பிதழ் (தமிழ்)
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Dyana Sloga Section */}
      <section
        id="dyanasloga"
        className="anchor-offset border-y border-temple-border/70 bg-temple-ice-light py-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-semibold text-temple-navy">
            Dyana Sloga
          </h2>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[260px_1fr]">
            <div className="mx-auto max-w-[260px] overflow-hidden rounded-lg border border-temple-border bg-white shadow-sm">
              <img
                src="/images/deities/bala-tripurasundari.jpg"
                alt="Sri Bala TripuraSundari"
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-temple-navy">
                  {DYANA_SLOGA.titleEn}
                </h3>
                <div className="mt-2 space-y-1 text-base leading-relaxed text-temple-slate">
                  {DYANA_SLOGA.linesEn.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <div className="border-t border-temple-border pt-5">
                <h3 className="text-lg font-semibold text-temple-navy">
                  {DYANA_SLOGA.titleTa}
                </h3>
                <div className="mt-2 space-y-1 text-base leading-relaxed text-temple-slate">
                  {DYANA_SLOGA.linesTa.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section id="upcomingevents" className="anchor-offset mx-auto max-w-4xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-3xl font-semibold text-temple-navy">Upcoming Events</h2>
        <p className="mt-3 text-temple-muted">
          Listed here are upcoming events at the temple. You can also view all recurring
          poojas and scheduled events for the next few months by clicking the link below.
        </p>

        <div className="mt-8 rounded-lg border border-temple-border bg-temple-ice-light p-8">
          {UPCOMING_EVENTS.length === 0 ? (
            <p className="text-base font-medium text-temple-slate">
              No events at the moment
            </p>
          ) : (
            <ul className="space-y-3 text-left">
              {UPCOMING_EVENTS.map((ev) => (
                <li
                  key={ev.slug}
                  className="rounded border border-temple-border bg-white p-4"
                >
                  <p className="font-semibold text-temple-navy">{ev.title}</p>
                  <p className="text-sm text-temple-muted">{ev.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6">
          <Link
            href="/events"
            className="inline-block rounded bg-temple-navy px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-temple-navy-dark"
          >
            See All Events
          </Link>
        </div>
      </section>
    </div>
  );
}
