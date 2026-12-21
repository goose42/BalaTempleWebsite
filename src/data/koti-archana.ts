import type { Localized } from "@/i18n/types";

export interface NamavaliDocument {
  id: string;
  anchorLabel: Localized;
  title: Localized;
  language: Localized;
  pdfPath: string | null;
}

export const KOTI_ARCHANA_AUDIO = {
  title: {
    en: "Sri Bala Sahasranamavali by KMS",
    ta: "ஸ்ரீ பால சகஸ்ரநாமாவளி – கே.எம்.எஸ்.",
  } satisfies Localized,
  duration: "30:24",
  // Host the MP3 on Cloudflare R2 (public bucket/object) and paste the public URL here.
  // Kept out of git because the file is ~42 MB.
  audioPath: null as string | null,
};

export const KOTI_ARCHANA_DOCUMENTS: NamavaliDocument[] = [
  {
    id: "namavali",
    anchorLabel: {
      en: "Koti Archanai Namavali",
      ta: "கோடி அர்ச்சனை நாமாவளி",
    },
    title: { en: "Namavali", ta: "நாமாவளி" },
    language: { en: "Tamil / Sanskrit", ta: "தமிழ் / சமஸ்கிருதம்" },
    pdfPath: null, // Tamil/Sanskrit PDF not yet exported
  },
  {
    id: "telugunamavali",
    anchorLabel: {
      en: "Koti Archanai Telugu",
      ta: "கோடி அர்ச்சனை தெலுங்கு",
    },
    title: { en: "Telugu Namavali", ta: "தெலுங்கு நாமாவளி" },
    language: { en: "Telugu", ta: "தெலுங்கு" },
    pdfPath: "/pdf/koti-archana-telugu.pdf",
  },
  {
    id: "kannadanamavali",
    anchorLabel: {
      en: "Koti Archanai Kannada",
      ta: "கோடி அர்ச்சனை கன்னடம்",
    },
    title: { en: "Kannada Namavali", ta: "கன்னட நாமாவளி" },
    language: { en: "Kannada", ta: "கன்னடம்" },
    pdfPath: "/pdf/koti-archana-kannada.pdf",
  },
  {
    id: "malayalamnamavali",
    anchorLabel: {
      en: "Koti Archanai Malayalam",
      ta: "கோடி அர்ச்சனை மலையாளம்",
    },
    title: { en: "Malayalam Namavali", ta: "மலையாள நாமாவளி" },
    language: { en: "Malayalam", ta: "மலையாளம்" },
    pdfPath: "/pdf/koti-archana-malayalam.pdf",
  },
];
