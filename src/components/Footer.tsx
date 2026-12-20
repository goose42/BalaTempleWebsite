import Link from "next/link";
import { TEMPLE_INFO } from "@/data/temple";
import { UI } from "@/i18n/dictionary";
import { LocalizedText } from "./LocalizedText";
import { PendingBadge } from "./PendingBadge";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="mt-16 border-t border-temple-border bg-temple-navy-dark text-temple-ice"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Address & phone */}
          <div>
            <h2 className="text-lg font-semibold text-white">
              <LocalizedText value={TEMPLE_INFO.name} />
            </h2>
            <address className="mt-3 space-y-0.5 text-sm not-italic leading-relaxed text-temple-ice/90">
              {TEMPLE_INFO.address.slice(0, 3).map((line) => (
                <LocalizedText key={line.en} as="p" value={line} />
              ))}
              <p>
                <LocalizedText value={TEMPLE_INFO.address[3]} />{" "}
                <PendingBadge
                  label={UI.pending.label}
                  className="border-amber-300/70 bg-amber-950/60 text-amber-200"
                />
              </p>
            </address>
            <p className="mt-3 text-sm">
              <LocalizedText value={UI.footer.phone} />:{" "}
              <a
                href={TEMPLE_INFO.phoneHref}
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                {TEMPLE_INFO.phone}
              </a>
            </p>
          </div>

          {/* Timings */}
          <div>
            <h2 className="text-lg font-semibold text-white">
              <LocalizedText value={UI.home.templeTiming} />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-temple-ice/90">
              <LocalizedText value={TEMPLE_INFO.timings.morningLabel} />:{" "}
              <LocalizedText value={TEMPLE_INFO.timings.morning} />
              <br />
              <LocalizedText value={TEMPLE_INFO.timings.eveningLabel} />:{" "}
              <LocalizedText value={TEMPLE_INFO.timings.evening} />
            </p>
          </div>

          {/* Contributions / Bank details */}
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="text-lg font-semibold text-white">
              <LocalizedText value={UI.footer.contributions} />
            </h2>
            <div className="mt-3 rounded-lg border border-dashed border-amber-300/50 bg-white/5 p-4 text-sm leading-relaxed text-temple-ice/90">
              <p className="font-medium text-white">
                <LocalizedText value={UI.footer.bankTransfer} />
              </p>
              <div className="mt-2 space-y-1.5 text-xs">
                <p>
                  <LocalizedText value={UI.footer.accountName} />:{" "}
                  <PendingBadge
                    label={UI.pending.label}
                    className="border-amber-300/70 bg-amber-950/60 text-amber-200"
                  />
                </p>
                <p>
                  <LocalizedText value={UI.footer.bankBranch} />:{" "}
                  <PendingBadge
                    label={UI.pending.label}
                    className="border-amber-300/70 bg-amber-950/60 text-amber-200"
                  />
                </p>
                <p>
                  <LocalizedText value={UI.footer.ifscAccount} />:{" "}
                  <PendingBadge
                    label={UI.pending.label}
                    className="border-amber-300/70 bg-amber-950/60 text-amber-200"
                  />
                </p>
                <p>
                  <LocalizedText value={UI.footer.upi} />:{" "}
                  <PendingBadge
                    label={UI.pending.label}
                    className="border-amber-300/70 bg-amber-950/60 text-amber-200"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-temple-ice/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <LocalizedText value={TEMPLE_INFO.name} />.{" "}
            <LocalizedText value={UI.footer.rights} />
          </p>
          <div className="flex gap-4">
            <Link href="/about-temple" className="hover:text-white">
              <LocalizedText value={UI.nav.aboutTemple} />
            </Link>
            <Link href="/events" className="hover:text-white">
              <LocalizedText value={UI.nav.events} />
            </Link>
            <Link href="/contact-us" className="hover:text-white">
              <LocalizedText value={UI.nav.contactUs} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
