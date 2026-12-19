export interface GalleryMediaItem {
  id: string;
  type: "image" | "video" | "youtube";
  title: string;
  src: string;
  poster?: string;
  alt: string;
  /** True when the original Wix video file still needs to be exported */
  pendingAsset?: boolean;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  width?: number;
  height?: number;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description?: string;
  items: GalleryMediaItem[];
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: "kumkuma-kappu-2022",
    title: "Kumkuma Kappu 15 Apr 2022",
    items: [
      {
        id: "kk-1",
        type: "image",
        title: "Kumkuma Kappu 15 Apr 2022",
        src: "/images/gallery/special/kumkuma-kappu-2022.jpg",
        alt: "Bala TripuraSundari Kumkuma Kappu Alangaram 15 Apr 2022",
      },
    ],
  },
  {
    id: "adi-velli-2020",
    title: "Adi Velli Alangaram 2020",
    items: [
      {
        id: "av-1",
        type: "youtube",
        title: "Adi Velli Alangaram 2020 (Video)",
        src: "/images/gallery/special/adi-velli-2020.jpg",
        alt: "Adi Velli Alangaram 2020 video thumbnail",
        youtubeUrl: "https://youtu.be/3B2g9VBN6VI",
        youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/3B2g9VBN6VI",
      },
    ],
  },
  {
    id: "fourth-anniversary",
    title: "Fourth Anniversary Celebration",
    items: [
      {
        id: "fa-1",
        type: "image",
        title: "Fourth Anniversary",
        src: "/images/gallery/fourth-anniversary/photo-1.jpg",
        alt: "Fourth Anniversary Celebration photo",
      },
      {
        id: "fa-2",
        type: "video",
        title: "Fourth Anniversary (Video)",
        src: "/images/gallery/fourth-anniversary/video-1-poster.jpg",
        poster: "/images/gallery/fourth-anniversary/video-1-poster.jpg",
        alt: "Fourth Anniversary video poster",
        pendingAsset: true,
        width: 352,
        height: 640,
      },
      {
        id: "fa-3",
        type: "image",
        title: "Fourth Anniversary",
        src: "/images/gallery/fourth-anniversary/photo-2.jpg",
        alt: "Fourth Anniversary Celebration",
      },
      {
        id: "fa-4",
        type: "video",
        title: "Fourth Anniversary Puja (Video)",
        src: "/images/gallery/fourth-anniversary/video-2-poster.jpg",
        poster: "/images/gallery/fourth-anniversary/video-2-poster.jpg",
        alt: "Fourth Anniversary Puja video poster",
        pendingAsset: true,
        width: 1080,
        height: 1920,
      },
    ],
  },
  {
    id: "navaratri-2018",
    title: "Navaratri 2018",
    items: Array.from({ length: 10 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        id: `nav-2018-${n}`,
        type: "image" as const,
        title: i === 0 ? "Navaratri 2018" : `Navaratri 2018 — Photo ${i + 1}`,
        src: `/images/gallery/navaratri-2018/photo-${n}.jpg`,
        alt: `Navaratri 2018 celebration photo ${i + 1}`,
      };
    }),
  },
  {
    id: "file-photos",
    title: "File Photos",
    items: [
      {
        id: "fp-1",
        type: "image",
        title: "Temple Front View",
        src: "/images/gallery/file-photos/temple-front-view.jpg",
        alt: "Temple Front View",
      },
      {
        id: "fp-2",
        type: "image",
        title: "Temple Photo",
        src: "/images/gallery/file-photos/photo-2.jpg",
        alt: "Sri BalaTripuraSundari Temple",
      },
      {
        id: "fp-3",
        type: "image",
        title: "Temple Photo",
        src: "/images/gallery/file-photos/photo-3.jpg",
        alt: "Sri BalaTripuraSundari Temple file photo 3",
      },
      {
        id: "fp-4",
        type: "image",
        title: "Temple Photo",
        src: "/images/gallery/file-photos/photo-4.jpg",
        alt: "Sri BalaTripuraSundari Temple Bala Subramaniar",
      },
      {
        id: "fp-5",
        type: "image",
        title: "Temple Photo",
        src: "/images/gallery/file-photos/photo-5.jpg",
        alt: "Sri BalaTripuraSundari Temple Bala Vinayagar",
      },
      {
        id: "fp-6",
        type: "image",
        title: "Temple Photo",
        src: "/images/gallery/file-photos/photo-6.jpg",
        alt: "Sri BalaTripuraSundari Temple file photo 6",
      },
      {
        id: "fp-7",
        type: "video",
        title: "Temple Video",
        src: "/images/gallery/file-photos/video-1-poster.jpg",
        poster: "/images/gallery/file-photos/video-1-poster.jpg",
        alt: "Temple celebration video poster",
        pendingAsset: true,
        width: 848,
        height: 480,
      },
      {
        id: "fp-8",
        type: "image",
        title: "Bala Vinayagar",
        src: "/images/gallery/file-photos/bala-vinayagar.jpg",
        alt: "Bala Vinayagar",
      },
    ],
  },
];
