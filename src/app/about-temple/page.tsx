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

export const metadata: Metadata = {
  title: "About Temple",
  description:
    "History, Sannadhis, Dyana Sloga meaning, and Sri Bala Ashtotram (108 names) at Sri BalaTripuraSundari Temple.",
};

export default function AboutTemplePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          About Temple
        </h1>
        <nav
          aria-label="About Temple sections"
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          <a
            href="#history"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            History
          </a>
          <a
            href="#sannadhis"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Sannadhis
          </a>
          <a
            href="#ashtotram"
            className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Ashtotram
          </a>
        </nav>
      </header>

      {/* History */}
      <section id="history" className="anchor-offset py-12">
        <h2 className="text-2xl font-semibold text-temple-navy">History</h2>
        <div className="mt-6 rounded-lg border border-temple-border bg-temple-ice-light p-6">
          <div className="space-y-1 text-center text-base font-medium text-temple-navy">
            {DYANA_SLOGA.linesEn.map((line) => (
              <p key={line}>{line.replace(/!!$/, "")}</p>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-temple-slate">
            {DYANA_SLOGA.meaningEn}
          </p>
        </div>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-temple-slate">
          {TEMPLE_HISTORY.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Sannadhis */}
      <section
        id="sannadhis"
        className="anchor-offset border-t border-temple-border py-12"
      >
        <h2 className="text-center text-2xl font-semibold text-temple-navy">
          Sannadhis
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {SANNADHIS.map((deity) => (
            <figure
              key={deity.name}
              className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light text-center shadow-sm"
            >
              <img
                src={deity.image}
                alt={deity.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="p-4">
                <h3 className="text-lg font-semibold text-temple-navy">
                  {deity.name}
                </h3>
                <p className="text-sm text-temple-muted">{deity.subtitle}</p>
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
            {ASHTOTRAM_TITLE}
          </h2>
          <div className="mt-4 space-y-1 text-center text-base font-medium text-temple-navy">
            {ASHTOTRAM_INTRO.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mt-4 text-center text-sm font-semibold text-temple-blue-mid">
            {ASHTOTRAM_INSTRUCTION}
          </p>

          <hr className="my-6 border-temple-border" />

          <ol className="grid gap-x-8 gap-y-2 text-sm leading-relaxed text-temple-slate sm:grid-cols-2 lg:grid-cols-3">
            {ASHTOTRAM_NAMES.map((name, idx) => (
              <li key={`${idx + 1}-${name}`} className="flex gap-2">
                <span className="w-7 shrink-0 text-right font-mono text-xs text-temple-muted">
                  {idx + 1}.
                </span>
                <span>{name}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-t border-temple-border pt-4 text-center text-sm font-semibold text-temple-navy">
            {ASHTOTRAM_CLOSING}
          </p>
        </div>
      </section>
    </div>
  );
}
