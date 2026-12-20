import Link from "next/link";
import { DYANA_SLOGA, TEMPLE_INFO } from "@/data/temple";
import { UPCOMING_EVENTS } from "@/data/events";
import { UI } from "@/i18n/dictionary";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedImage } from "@/components/LocalizedImage";
import { DocumentTitle } from "@/components/DocumentTitle";

export default function HomePage() {
  return (
    <div>
      <DocumentTitle
        title={{
          en: TEMPLE_INFO.siteTitle,
          ta: "திரிபுர சுந்தரி | ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம் | மறைமலைநகர்",
        }}
        withSiteName={false}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-temple-navy-dark text-white">
        <LocalizedImage
          src="/images/home-hero.jpg"
          alt={TEMPLE_INFO.name}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <LocalizedText
            as="p"
            value={UI.home.welcome}
            className="text-sm font-medium uppercase tracking-[0.2em] text-temple-ice"
          />
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            <LocalizedText value={TEMPLE_INFO.name} />
          </h1>

          {/* Temple Timings Card */}
          <div className="mx-auto mt-8 inline-block rounded-lg border border-white/25 bg-temple-navy-dark/75 px-6 py-4 backdrop-blur-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-temple-ice">
              <LocalizedText value={UI.home.templeTiming} />
            </h2>
            <div className="mt-2 space-y-1 text-sm sm:text-base">
              <p>
                <span className="font-semibold">
                  <LocalizedText value={TEMPLE_INFO.timings.morningLabel} />:
                </span>{" "}
                <LocalizedText value={TEMPLE_INFO.timings.morning} />
              </p>
              <p>
                <span className="font-semibold">
                  <LocalizedText value={TEMPLE_INFO.timings.eveningLabel} />:
                </span>{" "}
                <LocalizedText value={TEMPLE_INFO.timings.evening} />
              </p>
            </div>
          </div>

          {/* Quick action buttons matching live homepage */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#dyanasloga"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <LocalizedText value={UI.home.dyanaSloga} />
            </a>
            <Link
              href="/newsroom/sri-balavin-avataram"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <LocalizedText value={UI.home.avatar} />
            </Link>
            <a
              href={TEMPLE_INFO.links.saikrithiEbook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-temple-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-temple-blue-mid"
            >
              <LocalizedText value={UI.home.ebook} />
            </a>
            <a
              href="#upcomingevents"
              className="rounded border border-white/40 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <LocalizedText value={UI.home.upcomingEvents} />
            </a>
          </div>
        </div>
      </section>

      {/* Festival Invitation Flyers */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-temple-navy">
            <LocalizedText value={UI.home.dasaraTitle} />
          </h2>
          <LocalizedText
            as="p"
            value={UI.home.dasaraNote}
            className="mx-auto mt-1 max-w-2xl text-xs text-temple-muted"
          />
        </div>
        <div className="mx-auto max-w-lg">
          {/* Show only the flyer for the active language — toggled by CSS. */}
          <figure
            data-lang-only="en"
            className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm"
          >
            <LocalizedImage
              src="/images/flyers/dasara-2025-en.jpg"
              alt={{
                en: "Dasara 2025 Invitation Flyer (English)",
                ta: "தசரா 2025 அழைப்பிதழ் (ஆங்கிலம்)",
              }}
              loading="lazy"
              className="w-full object-contain"
            />
            <figcaption className="px-4 py-2 text-center text-sm font-medium text-temple-navy">
              <LocalizedText value={UI.home.flyerEn} />
            </figcaption>
          </figure>
          <figure
            data-lang-only="ta"
            className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm"
          >
            <LocalizedImage
              src="/images/flyers/dasara-2025-ta.jpg"
              alt={{
                en: "Dasara 2025 Invitation Flyer (Tamil)",
                ta: "தசரா 2025 ஆண்டு விழா அழைப்பிதழ் (தமிழ்)",
              }}
              loading="lazy"
              className="w-full object-contain"
            />
            <figcaption className="px-4 py-2 text-center text-sm font-medium text-temple-navy">
              <LocalizedText value={UI.home.flyerTa} />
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
            <LocalizedText value={UI.home.dyanaSloga} />
          </h2>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[260px_1fr]">
            <div className="mx-auto max-w-[260px] overflow-hidden rounded-lg border border-temple-border bg-white shadow-sm">
              <LocalizedImage
                src="/images/deities/bala-tripurasundari.jpg"
                alt={{
                  en: "Sri Bala TripuraSundari",
                  ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி",
                }}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-temple-navy">
                <LocalizedText value={DYANA_SLOGA.title} />
              </h3>
              <div className="space-y-1 text-base leading-relaxed text-temple-slate">
                {DYANA_SLOGA.lines.map((line) => (
                  <LocalizedText key={line.en} as="p" value={line} />
                ))}
              </div>
              <LocalizedText
                as="p"
                value={DYANA_SLOGA.meaning}
                className="border-t border-temple-border pt-4 text-sm leading-relaxed text-temple-slate"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section
        id="upcomingevents"
        className="anchor-offset mx-auto max-w-4xl px-4 py-14 text-center sm:px-6"
      >
        <h2 className="text-3xl font-semibold text-temple-navy">
          <LocalizedText value={UI.home.upcomingEvents} />
        </h2>
        <LocalizedText
          as="p"
          value={UI.home.upcomingDescription}
          className="mt-3 text-temple-muted"
        />

        <div className="mt-8 rounded-lg border border-temple-border bg-temple-ice-light p-8">
          {UPCOMING_EVENTS.length === 0 ? (
            <p className="text-base font-medium text-temple-slate">
              <LocalizedText value={UI.home.noEvents} />
            </p>
          ) : (
            <ul className="space-y-3 text-left">
              {UPCOMING_EVENTS.map((ev) => (
                <li
                  key={ev.slug}
                  className="rounded border border-temple-border bg-white p-4"
                >
                  <p className="font-semibold text-temple-navy">
                    <LocalizedText value={ev.title} />
                  </p>
                  <LocalizedText
                    as="p"
                    value={ev.description}
                    className="text-sm text-temple-muted"
                  />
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
            <LocalizedText value={UI.home.seeAllEvents} />
          </Link>
        </div>
      </section>
    </div>
  );
}
