import type { Metadata } from "next";
import {
  DYANA_SLOGA,
  SANNADHIS,
  TEMPLE_HISTORY,
} from "@/data/temple";
import {
  ASHTOTRAM_CLOSING,
  ASHTOTRAM_INSTRUCTION,
  ASHTOTRAM_INTRO,
  ASHTOTRAM_NAMES,
  ASHTOTRAM_TITLE,
} from "@/data/ashtotram";
import { UI } from "@/i18n/dictionary";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedImage } from "@/components/LocalizedImage";
import { LocalizedNav } from "@/components/LocalizedNav";
import { DocumentTitle } from "@/components/DocumentTitle";

export const metadata: Metadata = {
  title: "About Temple",
  description:
    "History, Sannadhis, Dyana Sloga meaning, and Sri Bala Ashtotram (108 names) at Sri BalaTripuraSundari Temple.",
};

export default function AboutTemplePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <DocumentTitle title={UI.nav.aboutTemple} />
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          <LocalizedText value={UI.about.title} />
        </h1>
        <LocalizedNav
          label={UI.about.sectionsNav}
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#history"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.about.history} />
          </a>
          <a
            href="#sannadhis"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.about.sannadhis} />
          </a>
          <a
            href="#ashtotram"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.about.ashtotram} />
          </a>
        </LocalizedNav>
      </header>

      {/* History */}
      <section id="history" className="anchor-offset py-12">
        <h2 className="text-2xl font-semibold text-temple-navy">
          <LocalizedText value={UI.about.history} />
        </h2>
        <div className="mt-6 rounded-lg border border-temple-border bg-temple-ice-light p-6">
          <div className="space-y-1 text-center text-base font-medium text-temple-navy">
            {DYANA_SLOGA.lines.map((line) => (
              <LocalizedText key={line.en} as="p" value={line} />
            ))}
          </div>
          <LocalizedText
            as="p"
            value={DYANA_SLOGA.meaning}
            className="mt-4 text-sm leading-relaxed text-temple-slate"
          />
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-temple-slate">
          {TEMPLE_HISTORY.map((paragraph) => (
            <LocalizedText key={paragraph.en} as="p" value={paragraph} />
          ))}
        </div>
      </section>

      {/* Sannadhis */}
      <section
        id="sannadhis"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <h2 className="text-center text-2xl font-semibold text-temple-navy">
          <LocalizedText value={UI.about.sannadhis} />
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {SANNADHIS.map((deity) => (
            <figure
              key={deity.name.en}
              className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light text-center shadow-sm"
            >
              <LocalizedImage
                src={deity.image}
                alt={deity.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="p-4">
                <h3 className="text-lg font-semibold text-temple-navy">
                  <LocalizedText value={deity.name} />
                </h3>
                <LocalizedText
                  as="p"
                  value={deity.subtitle}
                  className="text-sm text-temple-muted"
                />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 108 Bala Ashtotram */}
      <section
        id="ashtotram"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <div className="rounded-lg border border-temple-border bg-temple-ice-light p-6 sm:p-8">
          <h2 className="text-center text-2xl font-semibold text-temple-navy">
            <LocalizedText value={ASHTOTRAM_TITLE} />
          </h2>
          <div className="mt-4 space-y-1 text-center text-base font-medium text-temple-navy">
            {ASHTOTRAM_INTRO.map((line) => (
              <LocalizedText key={line.en} as="p" value={line} />
            ))}
          </div>
          <LocalizedText
            as="p"
            value={ASHTOTRAM_INSTRUCTION}
            className="mt-4 text-center text-sm font-semibold text-temple-blue-mid"
          />

          <hr className="my-6 border-temple-border" />

          <ol className="grid gap-x-8 gap-y-2 text-sm leading-relaxed text-temple-slate sm:grid-cols-2 lg:grid-cols-3">
            {ASHTOTRAM_NAMES.map((name, idx) => (
              <li key={`${idx + 1}-${name.en}`} className="flex gap-2">
                <span className="w-7 shrink-0 text-right font-mono text-xs text-temple-muted">
                  {idx + 1}.
                </span>
                <LocalizedText value={name} />
              </li>
            ))}
          </ol>

          <LocalizedText
            as="p"
            value={ASHTOTRAM_CLOSING}
            className="mt-8 border-t border-temple-border pt-4 text-center text-sm font-semibold text-temple-navy"
          />
        </div>
      </section>
    </div>
  );
}
