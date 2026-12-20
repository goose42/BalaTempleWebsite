import type { Metadata } from "next";
import { GALLERY_ALBUMS } from "@/data/gallery";
import { GalleryClient } from "@/components/GalleryClient";
import { LocalizedText } from "@/components/LocalizedText";
import { DocumentTitle } from "@/components/DocumentTitle";
import { UI } from "@/i18n/dictionary";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and videos from festivals, Kumkuma Kappu, Adi Velli Alangaram, Fourth Anniversary, and Navaratri celebrations at Sri BalaTripuraSundari Temple.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <DocumentTitle title={UI.nav.gallery} />
      <header className="mb-8 border-b border-temple-border pb-6 text-center">
        <h1 className="text-3xl font-bold text-temple-navy sm:text-4xl">
          <LocalizedText value={UI.gallery.title} />
        </h1>
        <LocalizedText
          as="p"
          value={UI.gallery.description}
          className="mt-2 text-sm text-temple-muted"
        />
      </header>
      <GalleryClient albums={GALLERY_ALBUMS} />
    </div>
  );
}
