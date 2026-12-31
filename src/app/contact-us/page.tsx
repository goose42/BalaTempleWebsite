import type { Metadata } from "next";
import { TEMPLE_INFO } from "@/data/temple";
import { PendingBadge } from "@/components/PendingBadge";
import { LocalizedText } from "@/components/LocalizedText";
import { LocalizedImage } from "@/components/LocalizedImage";
import { LocalizedIframe } from "@/components/LocalizedIframe";
import { DocumentTitle } from "@/components/DocumentTitle";
import { UI } from "@/i18n/dictionary";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Directions, map, phone number, timings, and donation details for Sri BalaTripuraSundari Temple, Maraimalai Nagar.",
};

export default function ContactUsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <DocumentTitle title={UI.nav.contactUs} />
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          <LocalizedText value={UI.contact.title} />
        </h1>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={TEMPLE_INFO.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-temple-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-temple-navy-dark"
          >
            <LocalizedText value={UI.contact.getDirections} />
          </a>
          <a
            href="#covidetiquettes"
            className="rounded border border-temple-border bg-temple-ice-light px-5 py-2 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            <LocalizedText value={UI.contact.covidEtiquettes} />
          </a>
        </div>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Temple Photo & Contact Info */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
            <LocalizedImage
              src="/images/contact-temple.jpg"
              alt={{
                en: "Sri BalaTripuraSundari Temple exterior",
                ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலய வெளித்தோற்றம்",
              }}
              className="w-full object-cover"
            />
          </div>

          <div className="rounded-lg border border-temple-border bg-temple-ice-light p-6">
            <h2 className="text-xl font-semibold text-temple-navy">
              <LocalizedText value={TEMPLE_INFO.name} />
            </h2>

            <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-temple-slate">
              {TEMPLE_INFO.address.map((line) => (
                <LocalizedText key={line.en} as="p" value={line} />
              ))}
            </address>

            <div className="mt-4 space-y-1.5 text-sm text-temple-slate">
              <p>
                <strong>
                  <LocalizedText value={UI.contact.phone} />:
                </strong>{" "}
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="font-medium text-temple-navy underline-offset-4 hover:underline"
                >
                  {TEMPLE_INFO.phone}
                </a>
              </p>
              <p>
                <strong>
                  <LocalizedText value={UI.contact.email} />:
                </strong>{" "}
                <PendingBadge label={UI.pending.label} />
              </p>
              <p>
                <strong>
                  <LocalizedText value={TEMPLE_INFO.timings.morningLabel} />:
                </strong>{" "}
                <LocalizedText value={TEMPLE_INFO.timings.morning} />
              </p>
              <p>
                <strong>
                  <LocalizedText value={TEMPLE_INFO.timings.eveningLabel} />:
                </strong>{" "}
                <LocalizedText value={TEMPLE_INFO.timings.evening} />
              </p>
            </div>
          </div>
        </div>

        {/* Map Embed & Donation Placeholder */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-temple-border bg-white shadow-sm">
            <LocalizedIframe
              src={TEMPLE_INFO.links.googleMapsEmbed}
              title={UI.contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0"
            />
            <div className="flex items-center justify-between gap-2 bg-temple-ice-light px-4 py-3 text-sm">
              <span className="text-temple-slate">
                <LocalizedText value={UI.contact.location} />
              </span>
              <a
                href={TEMPLE_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 font-semibold text-temple-blue-mid hover:text-temple-navy hover:underline"
              >
                <LocalizedText value={UI.contact.openMaps} />
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-temple-border bg-temple-ice-light p-6">
            <h2 className="text-lg font-semibold text-temple-navy">
              <LocalizedText value={UI.contact.contributions} />
            </h2>
            <LocalizedText
              as="p"
              value={UI.contact.contributionsNote}
              className="mt-1 text-xs text-temple-muted"
            />
            <dl className="mt-4 space-y-2 text-sm text-temple-slate">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.accountName} />
                </dt>
                <dd className="text-right">
                  <LocalizedText value={TEMPLE_INFO.donations.accountName} />
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.bankBranch} />
                </dt>
                <dd className="text-right">
                  <LocalizedText value={TEMPLE_INFO.donations.bankName} />,{" "}
                  <LocalizedText value={TEMPLE_INFO.donations.branch} />
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.accountType} />
                </dt>
                <dd className="text-right">
                  <LocalizedText value={TEMPLE_INFO.donations.accountType} />
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.ifsc} />
                </dt>
                <dd className="text-right font-mono">
                  {TEMPLE_INFO.donations.ifsc}
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.accountNumber} />
                </dt>
                <dd className="break-all text-right font-mono">
                  {TEMPLE_INFO.donations.accountNumber}
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.googlePayPaytm} />
                </dt>
                <dd className="text-right font-mono">
                  <a
                    href={`tel:+91${TEMPLE_INFO.donations.googlePay}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {TEMPLE_INFO.donations.googlePay}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <dt className="font-medium">
                  <LocalizedText value={UI.contact.upi} />
                </dt>
                <dd className="break-all text-right font-mono">
                  {TEMPLE_INFO.donations.upiId}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Covid Etiquettes anchor matching live site */}
      <section
        id="covidetiquettes"
        className="anchor-offset mt-12 rounded-lg border border-temple-border bg-temple-ice-light p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-temple-navy">
            <LocalizedText value={UI.contact.covidEtiquettes} />
          </h2>
          <PendingBadge
            label={UI.pending.label}
            detail={UI.contact.covidPendingDetail}
          />
        </div>
        <LocalizedText
          as="p"
          value={UI.contact.covidText}
          className="mt-2 text-sm text-temple-muted"
        />
      </section>
    </div>
  );
}
