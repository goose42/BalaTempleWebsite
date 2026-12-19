import type { Metadata } from "next";
import { TEMPLE_INFO } from "@/data/temple";
import { PendingBadge } from "@/components/PendingBadge";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Directions, map, phone number, timings, and donation details for Sri BalaTripuraSundari Temple, Maraimalai Nagar.",
};

export default function ContactUsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          Contact Us
        </h1>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a
            href={TEMPLE_INFO.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-temple-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-temple-navy-dark"
          >
            Get Directions
          </a>
          <a
            href="#covidetiquettes"
            className="rounded border border-temple-border bg-temple-ice-light px-5 py-2 text-sm font-medium text-temple-navy hover:bg-temple-ice"
          >
            Covid Etiquettes
          </a>
        </div>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Temple Photo & Contact Info */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-temple-border bg-temple-ice-light shadow-sm">
            <img
              src="/images/contact-temple.jpg"
              alt="Sri BalaTripuraSundari Temple exterior"
              className="w-full object-cover"
            />
          </div>

          <div className="rounded-lg border border-temple-border bg-temple-ice-light p-6">
            <h2 className="text-xl font-semibold text-temple-navy">
              {TEMPLE_INFO.nameEn}
            </h2>
            <p className="mt-1 text-base font-medium text-temple-blue-mid">
              {TEMPLE_INFO.nameTa}
            </p>

            <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-temple-slate">
              <p>Sattamangalam Padappai Road,</p>
              <p>Sattamangalam, Maraimalai Nagar,</p>
              <p>Kanchipuram District,</p>
              <p>
                Tamil Nadu <PendingBadge label="<TO BE ADDED>" />
              </p>
            </address>

            <div className="mt-4 space-y-1.5 text-sm text-temple-slate">
              <p>
                <strong>Phone:</strong>{" "}
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="font-medium text-temple-navy underline-offset-4 hover:underline"
                >
                  {TEMPLE_INFO.phone}
                </a>
              </p>
              <p>
                <strong>Email:</strong> <PendingBadge label="<TO BE ADDED>" />
              </p>
              <p>
                <strong>{TEMPLE_INFO.timings.morningLabel}:</strong>{" "}
                {TEMPLE_INFO.timings.morning}
              </p>
              <p>
                <strong>{TEMPLE_INFO.timings.eveningLabel}:</strong>{" "}
                {TEMPLE_INFO.timings.evening}
              </p>
            </div>
          </div>
        </div>

        {/* Map Embed & Donation Placeholder */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-lg border border-temple-border bg-white shadow-sm">
            <iframe
              src={TEMPLE_INFO.links.googleMapsEmbed}
              title="Map showing Sri BalaTripuraSundari Temple location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0"
            />
            <div className="flex items-center justify-between bg-temple-ice-light px-4 py-3 text-sm">
              <span className="text-temple-slate">Sattamangalam, Maraimalai Nagar</span>
              <a
                href={TEMPLE_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-temple-blue-mid hover:text-temple-navy hover:underline"
              >
                Open Maps →
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-dashed border-amber-500/70 bg-amber-50/60 p-6">
            <h2 className="text-lg font-semibold text-temple-navy">
              Contributions &amp; Donations
            </h2>
            <p className="mt-1 text-xs text-temple-muted">
              Official bank account, IFSC, UPI ID, and QR code will be confirmed and added here.
            </p>
            <dl className="mt-4 space-y-2 text-sm text-temple-slate">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium">Account / Trust Name</dt>
                <dd><PendingBadge label="<TO BE ADDED>" /></dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium">Bank &amp; Branch</dt>
                <dd><PendingBadge label="<TO BE ADDED>" /></dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium">IFSC Code</dt>
                <dd><PendingBadge label="<TO BE ADDED>" /></dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium">Account Number</dt>
                <dd><PendingBadge label="<TO BE ADDED>" /></dd>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-medium">UPI / GPay / Paytm</dt>
                <dd><PendingBadge label="<TO BE ADDED>" /></dd>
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
            Covid Etiquettes
          </h2>
          <PendingBadge
            label="<TO BE ADDED>"
            detail="Confirm whether this section is still needed"
          />
        </div>
        <p className="mt-2 text-sm text-temple-muted">
          Placeholder section preserved 1:1 from the Wix Contact Us page anchor. Update
          with visitor etiquette guidelines or remove if no longer required.
        </p>
      </section>
    </div>
  );
}
