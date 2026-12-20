"use client";

import { useEffect, useRef, useState } from "react";
import type { GalleryAlbum, GalleryMediaItem } from "@/data/gallery";
import { UI } from "@/i18n/dictionary";
import { pick } from "@/i18n/types";
import { PendingBadge } from "./PendingBadge";
import { useLanguage } from "./LanguageProvider";

interface GalleryClientProps {
  albums: GalleryAlbum[];
}

export function GalleryClient({ albums }: GalleryClientProps) {
  const { lang } = useLanguage();
  const [activeAlbumId, setActiveAlbumId] = useState<string>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const visibleAlbums =
    activeAlbumId === "all"
      ? albums
      : albums.filter((album) => album.id === activeAlbumId);

  const flatItems: GalleryMediaItem[] = visibleAlbums.flatMap((a) => a.items);
  const selectedItem =
    selectedIndex !== null ? flatItems[selectedIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open || flatItems.length === 0) return;
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % flatItems.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + flatItems.length) % flatItems.length,
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [flatItems.length]);

  function openLightbox(item: GalleryMediaItem) {
    const idx = flatItems.findIndex((i) => i.id === item.id);
    if (idx === -1) return;
    setSelectedIndex(idx);
    dialogRef.current?.showModal();
  }

  function closeLightbox() {
    dialogRef.current?.close();
  }

  function isOutsideDialog(e: React.PointerEvent<HTMLDialogElement>) {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  }

  return (
    <div>
      {/* Album filter tabs */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={pick(UI.gallery.albumsNav, lang)}>
        <button
          type="button"
          role="tab"
          aria-selected={activeAlbumId === "all"}
          onClick={() => setActiveAlbumId("all")}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
            activeAlbumId === "all"
              ? "border-temple-navy bg-temple-navy text-white"
              : "border-temple-border bg-white text-temple-navy hover:bg-temple-ice-light"
          }`}
        >
          {pick(UI.gallery.allAlbums, lang)}
        </button>
        {albums.map((album) => (
          <button
            key={album.id}
            type="button"
            role="tab"
            aria-selected={activeAlbumId === album.id}
            onClick={() => setActiveAlbumId(album.id)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              activeAlbumId === album.id
                ? "border-temple-navy bg-temple-navy text-white"
                : "border-temple-border bg-white text-temple-navy hover:bg-temple-ice-light"
            }`}
          >
            {pick(album.title, lang)}
          </button>
        ))}
      </div>

      {/* Album sections */}
      <div className="space-y-12">
        {visibleAlbums.map((album) => (
          <section key={album.id} id={album.id} className="anchor-offset">
            <h2 className="mb-4 border-b border-temple-border pb-2 text-2xl font-semibold text-temple-navy">
              {pick(album.title, lang)}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {album.items.map((item) => (
                <figure
                  key={item.id}
                  className="group overflow-hidden rounded-lg border border-temple-border/70 bg-temple-ice-light shadow-sm"
                >
                  {item.type === "video" && !item.pendingAsset ? (
                    <video
                      controls
                      preload="none"
                      width={item.width ?? 800}
                      height={item.height ?? 450}
                      poster={item.poster}
                      className="aspect-video w-full bg-black object-contain"
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      className="relative block w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-temple-blue"
                    >
                      <img
                        src={item.src}
                        alt={pick(item.alt, lang)}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {(item.type === "youtube" || item.type === "video") && (
                        <span className="absolute inset-0 flex items-center justify-center bg-temple-navy-dark/35">
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-temple-navy shadow-md">
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </span>
                      )}
                    </button>
                  )}
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-sm text-temple-slate">
                    <span className="font-medium">{pick(item.title, lang)}</span>
                    {item.pendingAsset && (
                      <PendingBadge
                        label={UI.pending.label}
                        detail={UI.gallery.videoFile}
                      />
                    )}
                    {item.type === "youtube" && (
                      <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
                        YouTube
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Native modal <dialog> lightbox with closedby + Safari light-dismiss fallback */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        className="lightbox-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          setSelectedIndex(null);
          if (dialogRef.current) dialogRef.current.returnValue = "";
        }}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e)) {
            closeLightbox();
          }
          pressedOutsideRef.current = false;
        }}
      >
        {selectedItem && (
          <div className="flex max-h-[92svh] flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-3">
              <h1 id="lightbox-title" className="truncate text-base font-semibold text-white">
                {pick(selectedItem.title, lang)}
              </h1>
              <div className="flex shrink-0 items-center gap-2">
                {flatItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + flatItems.length) % flatItems.length,
                        )
                      }
                      aria-label={pick(UI.gallery.previous, lang)}
                      className="rounded border border-white/25 px-2.5 py-1 text-sm text-white hover:bg-white/15"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % flatItems.length,
                        )
                      }
                      aria-label={pick(UI.gallery.next, lang)}
                      className="rounded border border-white/25 px-2.5 py-1 text-sm text-white hover:bg-white/15"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  autoFocus
                  onClick={closeLightbox}
                  aria-label={pick(UI.gallery.closeLightbox, lang)}
                  className="rounded border border-white/25 px-3 py-1 text-sm font-medium text-white hover:bg-white/15"
                >
                  {pick(UI.gallery.close, lang)}
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-black p-4">
              {selectedItem.type === "youtube" && selectedItem.youtubeEmbedUrl ? (
                <div className="w-full max-w-4xl">
                  <div className="aspect-video w-full">
                    <iframe
                      src={selectedItem.youtubeEmbedUrl}
                      title={pick(selectedItem.title, lang)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full rounded"
                    />
                  </div>
                  {selectedItem.youtubeUrl && (
                    <p className="mt-2 text-center text-xs text-temple-ice">
                      <a
                        href={selectedItem.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white"
                      >
                        {pick(UI.gallery.openYoutube, lang)}
                      </a>
                    </p>
                  )}
                </div>
              ) : selectedItem.type === "video" && selectedItem.pendingAsset ? (
                <div className="flex flex-col items-center gap-4 text-center">
                  <img
                    src={selectedItem.src}
                    alt={pick(selectedItem.alt, lang)}
                    className="max-h-[60svh] w-auto rounded object-contain"
                  />
                  <PendingBadge
                    label={UI.pending.label}
                    detail={UI.gallery.pendingVideo}
                    className="border-amber-300 bg-amber-950/80 text-amber-100"
                  />
                </div>
              ) : (
                <img
                  src={selectedItem.src}
                  alt={pick(selectedItem.alt, lang)}
                  className="max-h-[78svh] w-auto rounded object-contain"
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
