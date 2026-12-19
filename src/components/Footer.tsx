import Link from "next/link";
import { TEMPLE_INFO } from "@/data/temple";
import { PendingBadge } from "./PendingBadge";

export function Footer() {
  return (
    <footer id="site-footer" className="mt-16 border-t border-temple-border bg-temple-navy-dark text-temple-ice">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* English address */}
          <div>
            <h2 className="text-lg font-semibold text-white">
              {TEMPLE_INFO.nameEn}
            </h2>
            <address className="mt-3 space-y-0.5 text-sm not-italic leading-relaxed text-temple-ice/90">
              {TEMPLE_INFO.addressEn.slice(0, 3).map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>
                Tamil Nadu <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" />
              </p>
            </address>
            <p className="mt-3 text-sm">
              Phone:{" "}
              <a
                href={TEMPLE_INFO.phoneHref}
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                {TEMPLE_INFO.phone}
              </a>
            </p>
          </div>

          {/* Tamil address */}
          <div>
            <h2 className="text-lg font-semibold text-white">
              {TEMPLE_INFO.nameTa}
            </h2>
            <address className="mt-3 space-y-0.5 text-sm not-italic leading-relaxed text-temple-ice/90">
              {TEMPLE_INFO.addressTa.slice(0, 3).map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p>
                தமிழ்நாடு, <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" />
              </p>
            </address>
            <p className="mt-3 text-sm text-temple-ice/90">
              {TEMPLE_INFO.timings.morningLabel}: {TEMPLE_INFO.timings.morning}
              <br />
              {TEMPLE_INFO.timings.eveningLabel}: {TEMPLE_INFO.timings.evening}
            </p>
          </div>

          {/* Contributions / Bank details */}
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="text-lg font-semibold text-white">Contributions</h2>
            <div className="mt-3 rounded-lg border border-dashed border-amber-300/50 bg-white/5 p-4 text-sm leading-relaxed text-temple-ice/90">
              <p className="font-medium text-white">Bank Transfer (IMPS/NEFT/RTGS) &amp; UPI</p>
              <div className="mt-2 space-y-1.5 text-xs">
                <p>Account / Trust Name: <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" /></p>
                <p>Bank &amp; Branch: <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" /></p>
                <p>IFSC / Account No: <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" /></p>
                <p>GPay / Paytm / UPI: <PendingBadge label="<TO BE ADDED>" className="border-amber-300/70 bg-amber-950/60 text-amber-200" /></p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-temple-ice/75 sm:flex-row">
          <p>© {new Date().getFullYear()} {TEMPLE_INFO.nameEn}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/about-temple" className="hover:text-white">About Temple</Link>
            <Link href="/events" className="hover:text-white">Events</Link>
            <Link href="/contact-us" className="hover:text-white">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
