import type { Metadata } from "next";
import {
  KOTI_ARCHANA_AUDIO,
  KOTI_ARCHANA_DOCUMENTS,
} from "@/data/koti-archana";
import { PendingBadge } from "@/components/PendingBadge";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedImage } from "@/components/LocalizedImage";
import { LocalizedNav } from "@/components/LocalizedNav";
import { DocumentTitle } from "@/components/DocumentTitle";
import { UI } from "@/i18n/dictionary";

export const metadata: Metadata = {
  title: "Koti Archana",
  description:
    "Sri Bala TripuraSundari Koti Archana Namavali PDFs (Tamil, Telugu, Kannada, Malayalam) and Sahasranamavali audio.",
};

export default function KotiArchanaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <DocumentTitle title={UI.nav.kotiArchana} />
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          <LocalizedText value={UI.kotiArchana.title} />
        </h1>
        <LocalizedNav
          label={UI.kotiArchana.sectionsNav}
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          {KOTI_ARCHANA_DOCUMENTS.map((doc) => (
            <a
              key={doc.id}
              href={`#${doc.id}`}
              className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
            >
              <LocalizedText value={doc.anchorLabel} />
            </a>
          ))}
        </LocalizedNav>
      </header>

      {/* Banner image */}
      <div className="mt-8 overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
        <LocalizedImage
          src="/images/koti-archana-banner.jpg"
          alt={UI.kotiArchana.bannerAlt}
          className="max-h-96 w-full object-cover"
        />
      </div>

      {/* Audio player section */}
      <section className="mt-10 rounded-lg border border-temple-border bg-temple-ice-light p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-temple-navy">
              <LocalizedText value={KOTI_ARCHANA_AUDIO.title} />
            </h2>
            <p className="text-sm text-temple-muted">
              <LocalizedText value={UI.kotiArchana.duration} />:{" "}
              {KOTI_ARCHANA_AUDIO.duration}
            </p>
          </div>
          {!KOTI_ARCHANA_AUDIO.audioPath && (
            <PendingBadge
              label={UI.pending.label}
              detail={UI.kotiArchana.pendingAudio}
            />
          )}
        </div>

        {KOTI_ARCHANA_AUDIO.audioPath ? (
          <div className="mt-4">
            <audio
              controls
              preload="none"
              src={KOTI_ARCHANA_AUDIO.audioPath}
              className="w-full"
            >
              <LocalizedText value={UI.kotiArchana.audioUnsupported} />
            </audio>
          </div>
        ) : (
          <p className="mt-4 rounded border border-dashed border-temple-border bg-white px-4 py-5 text-sm text-temple-muted">
            <LocalizedText value={UI.kotiArchana.audioPlaceholder} />
          </p>
        )}
      </section>

      {/* Multilingual Namavali PDFs */}
      <div className="mt-12 space-y-10">
        {KOTI_ARCHANA_DOCUMENTS.map((doc) => (
          <section
            key={doc.id}
            id={doc.id}
            className="anchor-offset rounded-lg border border-temple-border bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-temple-border pb-3">
              <div>
                <h2 className="text-2xl font-semibold text-temple-navy">
                  <LocalizedText value={doc.title} />
                </h2>
                <div className="text-sm text-temple-muted">
                  <LocalizedText value={doc.language} />
                </div>
              </div>
              {doc.pdfPath ? (
                <a
                  href={doc.pdfPath}
                  download
                  className="rounded bg-temple-navy px-4 py-2 text-sm font-semibold text-white hover:bg-temple-navy-dark"
                >
                  <LocalizedText value={UI.kotiArchana.downloadPdf} />
                </a>
              ) : (
                <PendingBadge
                  label={UI.pending.label}
                  detail={UI.kotiArchana.pendingPdf}
                />
              )}
            </div>

            {doc.pdfPath ? (
              <div className="mt-4">
                <iframe
                  src={doc.pdfPath}
                  title={doc.title.en}
                  className="h-[640px] w-full rounded border border-temple-border"
                />
              </div>
            ) : (
              <p className="mt-4 rounded border border-dashed border-temple-border bg-temple-ice-light p-6 text-sm text-temple-slate">
                <LocalizedText value={UI.kotiArchana.pdfPlaceholder} />
              </p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
