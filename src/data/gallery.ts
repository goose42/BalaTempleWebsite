import type { Localized } from "@/i18n/types";

export interface GalleryMediaItem {
  id: string;
  type: "image" | "video" | "youtube";
  title: Localized;
  src: string;
  poster?: string;
  alt: Localized;
  /** True when the original Wix video file still needs to be exported */
  pendingAsset?: boolean;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  width?: number;
  height?: number;
}

export interface GalleryAlbum {
  id: string;
  title: Localized;
  description?: Localized;
  items: GalleryMediaItem[];
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: "kumkuma-kappu-2022",
    title: {
      en: "Kumkuma Kappu 15 Apr 2022",
      ta: "கும்கும காப்பு 15 ஏப்ரல் 2022",
    },
    items: [
      {
        id: "kk-1",
        type: "image",
        title: {
          en: "Kumkuma Kappu 15 Apr 2022",
          ta: "கும்கும காப்பு 15 ஏப்ரல் 2022",
        },
        src: "/images/gallery/special/kumkuma-kappu-2022.jpg",
        alt: {
          en: "Bala TripuraSundari Kumkuma Kappu Alangaram 15 Apr 2022",
          ta: "பால திரிபுரசுந்தரி கும்கும காப்பு அலங்காரம் 15 ஏப்ரல் 2022",
        },
      },
    ],
  },
  {
    id: "adi-velli-2020",
    title: {
      en: "Adi Velli Alangaram 2020",
      ta: "ஆடி வெள்ளி அலங்காரம் 2020",
    },
    items: [
      {
        id: "av-1",
        type: "youtube",
        title: {
          en: "Adi Velli Alangaram 2020 (Video)",
          ta: "ஆடி வெள்ளி அலங்காரம் 2020 (காணொளி)",
        },
        src: "/images/gallery/special/adi-velli-2020.jpg",
        alt: {
          en: "Adi Velli Alangaram 2020 video thumbnail",
          ta: "ஆடி வெள்ளி அலங்காரம் 2020 காணொளிச் சிறுபடம்",
        },
        youtubeUrl: "https://youtu.be/3B2g9VBN6VI",
        youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/3B2g9VBN6VI",
      },
    ],
  },
  {
    id: "fourth-anniversary",
    title: {
      en: "Fourth Anniversary Celebration",
      ta: "நான்காம் ஆண்டு விழாக் கொண்டாட்டம்",
    },
    items: [
      {
        id: "fa-1",
        type: "image",
        title: { en: "Fourth Anniversary", ta: "நான்காம் ஆண்டு விழா" },
        src: "/images/gallery/fourth-anniversary/photo-1.jpg",
        alt: {
          en: "Fourth Anniversary Celebration photo",
          ta: "நான்காம் ஆண்டு விழாக் கொண்டாட்டப் புகைப்படம்",
        },
      },
      {
        id: "fa-2",
        type: "video",
        title: {
          en: "Fourth Anniversary (Video)",
          ta: "நான்காம் ஆண்டு விழா (காணொளி)",
        },
        src: "/images/gallery/fourth-anniversary/video-1-poster.jpg",
        poster: "/images/gallery/fourth-anniversary/video-1-poster.jpg",
        alt: {
          en: "Fourth Anniversary video poster",
          ta: "நான்காம் ஆண்டு விழா காணொளி சுவரொட்டி",
        },
        pendingAsset: true,
        width: 352,
        height: 640,
      },
      {
        id: "fa-3",
        type: "image",
        title: { en: "Fourth Anniversary", ta: "நான்காம் ஆண்டு விழா" },
        src: "/images/gallery/fourth-anniversary/photo-2.jpg",
        alt: {
          en: "Fourth Anniversary Celebration",
          ta: "நான்காம் ஆண்டு விழாக் கொண்டாட்டம்",
        },
      },
      {
        id: "fa-4",
        type: "video",
        title: {
          en: "Fourth Anniversary Puja (Video)",
          ta: "நான்காம் ஆண்டு விழா பூஜை (காணொளி)",
        },
        src: "/images/gallery/fourth-anniversary/video-2-poster.jpg",
        poster: "/images/gallery/fourth-anniversary/video-2-poster.jpg",
        alt: {
          en: "Fourth Anniversary Puja video poster",
          ta: "நான்காம் ஆண்டு விழா பூஜை காணொளி சுவரொட்டி",
        },
        pendingAsset: true,
        width: 1080,
        height: 1920,
      },
    ],
  },
  {
    id: "navaratri-2018",
    title: { en: "Navaratri 2018", ta: "நவராத்திரி 2018" },
    items: Array.from({ length: 10 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        id: `nav-2018-${n}`,
        type: "image" as const,
        title:
          i === 0
            ? { en: "Navaratri 2018", ta: "நவராத்திரி 2018" }
            : {
                en: `Navaratri 2018 — Photo ${i + 1}`,
                ta: `நவராத்திரி 2018 — புகைப்படம் ${i + 1}`,
              },
        src: `/images/gallery/navaratri-2018/photo-${n}.jpg`,
        alt: {
          en: `Navaratri 2018 celebration photo ${i + 1}`,
          ta: `நவராத்திரி 2018 கொண்டாட்டப் புகைப்படம் ${i + 1}`,
        },
      };
    }),
  },
  {
    id: "file-photos",
    title: { en: "File Photos", ta: "பழைய புகைப்படங்கள்" },
    items: [
      {
        id: "fp-1",
        type: "image",
        title: { en: "Temple Front View", ta: "ஆலய முன் தோற்றம்" },
        src: "/images/gallery/file-photos/temple-front-view.jpg",
        alt: { en: "Temple Front View", ta: "ஆலய முன் தோற்றம்" },
      },
      {
        id: "fp-2",
        type: "image",
        title: { en: "Temple Photo", ta: "ஆலயப் புகைப்படம்" },
        src: "/images/gallery/file-photos/photo-2.jpg",
        alt: {
          en: "Sri BalaTripuraSundari Temple",
          ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம்",
        },
      },
      {
        id: "fp-3",
        type: "image",
        title: { en: "Temple Photo", ta: "ஆலயப் புகைப்படம்" },
        src: "/images/gallery/file-photos/photo-3.jpg",
        alt: {
          en: "Sri BalaTripuraSundari Temple file photo 3",
          ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயப் பழைய புகைப்படம் 3",
        },
      },
      {
        id: "fp-4",
        type: "image",
        title: { en: "Temple Photo", ta: "ஆலயப் புகைப்படம்" },
        src: "/images/gallery/file-photos/photo-4.jpg",
        alt: {
          en: "Sri BalaTripuraSundari Temple Bala Subramaniar",
          ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம் பால சுப்ரமணியர்",
        },
      },
      {
        id: "fp-5",
        type: "image",
        title: { en: "Temple Photo", ta: "ஆலயப் புகைப்படம்" },
        src: "/images/gallery/file-photos/photo-5.jpg",
        alt: {
          en: "Sri BalaTripuraSundari Temple Bala Vinayagar",
          ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயம் பால விநாயகர்",
        },
      },
      {
        id: "fp-6",
        type: "image",
        title: { en: "Temple Photo", ta: "ஆலயப் புகைப்படம்" },
        src: "/images/gallery/file-photos/photo-6.jpg",
        alt: {
          en: "Sri BalaTripuraSundari Temple file photo 6",
          ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலயப் பழைய புகைப்படம் 6",
        },
      },
      {
        id: "fp-7",
        type: "video",
        title: { en: "Temple Video", ta: "ஆலயக் காணொளி" },
        src: "/images/gallery/file-photos/video-1-poster.jpg",
        poster: "/images/gallery/file-photos/video-1-poster.jpg",
        alt: {
          en: "Temple celebration video poster",
          ta: "ஆலயக் கொண்டாட்ட காணொளி சுவரொட்டி",
        },
        pendingAsset: true,
        width: 848,
        height: 480,
      },
      {
        id: "fp-8",
        type: "image",
        title: { en: "Bala Vinayagar", ta: "பால விநாயகர்" },
        src: "/images/gallery/file-photos/bala-vinayagar.jpg",
        alt: { en: "Bala Vinayagar", ta: "பால விநாயகர்" },
      },
    ],
  },
];
