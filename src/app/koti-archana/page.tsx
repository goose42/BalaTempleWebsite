import type { Metadata } from "next";
import {
  KOTI_ARCHANA_AUDIO,
  KOTI_ARCHANA_DOCUMENTS,
} from "@/data/koti-archana";
import { PendingBadge } from "@/components/PendingBadge";

export const metadata: Metadata = {
  title: "Koti Archana",
  description:
    "Sri Bala TripuraSundari Koti Archana Namavali PDFs (Tamil, Telugu, Kannada, Malayalam) and Sahasranamavali audio.",
};

export default function KotiArchanaPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          Sri Bala TripuraSundari Koti Archana
        </h1>
        <nav
          aria-label="Koti Archana sections"
          className="mt-5 flex flex-wrap justify-center gap-3"
        >
          {KOTI_ARCHANA_DOCUMENTS.map((doc) => (
            <a
              key={doc.id}
              href={`#${doc.id}`}
              className="rounded-full border border-temple-border bg-temple-ice-light px-4 py-1.5 text-sm font-medium text-temple-navy hover:bg-temple-ice"
            >
              {doc.anchorLabel}
            </a>
          ))}
        </nav>
      </header>

      {/* Banner image from live Koti Archana page */}
      <div className="mt-8 overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
        <img
          src="/images/koti-archana-banner.jpg"
          alt="Sri Bala TripuraSundari Koti Archana"
          className="max-h-96 w-full object-cover"
        />
      </div>

      {/* Audio player section */}
      <section className="mt-10 rounded-lg border border-temple-border bg-temple-ice-light p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-temple-navy">
              {KOTI_ARCHANA_AUDIO.title}
            </h2>
            <p className="text-sm text-temple-muted">
              Duration: {KOTI_ARCHANA_AUDIO.duration}
            </p>
          </div>
          {!KOTI_ARCHANA_AUDIO.audioPath && (
            <PendingBadge
              label="<TO BE ADDED>"
              detail="Export MP3 recording from Wix"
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
              Your browser does not support the audio element.
            </audio>
          </div>
        ) : (
          <div className="mt-4 rounded border border-dashed border-temple-border bg-white px-4 py-5 text-sm text-temple-muted">
            Audio player placeholder — once the MP3 file is exported from Wix (or
            hosted on Cloudflare R2 / object storage), set{" "}
            <code className="rounded bg-temple-ice-light px-1.5 py-0.5 text-xs text-temple-navy">
              audioPath
            </code>{" "}
            in <code className="rounded bg-temple-ice-light px-1.5 py-0.5 text-xs text-temple-navy">src/data/koti-archana.ts</code>.
          </div>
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
                  {doc.title}
                </h2>
                <p className="text-sm text-temple-muted">{doc.language}</p>
              </div>
              {doc.pdfPath ? (
                <a
                  href={doc.pdfPath}
                  download
                  className="rounded bg-temple-navy px-4 py-2 text-sm font-semibold text-white hover:bg-temple-navy-dark"
                >
                  Download PDF
                </a>
              ) : (
                <PendingBadge
                  label="<TO BE ADDED>"
                  detail="PDF unavailable on legacy Wix viewer"
                />
              )}
            </div>

            {doc.pdfPath ? (
              <div className="mt-4">
                <iframe
                  src={doc.pdfPath}
                  title={doc.title}
                  className="h-[640px] w-full rounded border border-temple-border"
                />
              </div>
            ) : (
              <div className="mt-4 rounded border border-dashed border-temple-border bg-temple-ice-light p-6 text-sm text-temple-slate">
                <p>
                  The original Wix <strong>PDF File Viewer</strong> widget is now
                  deprecated/unavailable on the live site. Place the recovered{" "}
                  <strong>{doc.language}</strong> Namavali PDF under{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs text-temple-navy">
                    public/pdf/
                  </code>{" "}
                  and update{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs text-temple-navy">
                    src/data/koti-archana.ts
                  </code>.
                </p>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
