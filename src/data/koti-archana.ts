export interface NamavaliDocument {
  id: string;
  anchorLabel: string;
  title: string;
  language: string;
  pdfPath: string | null;
}

export const KOTI_ARCHANA_AUDIO = {
  title: "Sri Bala Sahasranamavali by KMS",
  duration: "30:24",
  audioPath: null as string | null, // Export MP3 from Wix -> /audio/sri-bala-sahasranamavali-kms.mp3 (or CDN/R2)
};

export const KOTI_ARCHANA_DOCUMENTS: NamavaliDocument[] = [
  {
    id: "namavali",
    anchorLabel: "Koti Archanai Namavali",
    title: "Namavali",
    language: "Tamil / Sanskrit",
    pdfPath: null, // Place exported file at /pdf/koti-archana-namavali.pdf
  },
  {
    id: "telugunamavali",
    anchorLabel: "Koti Archanai Telugu",
    title: "Telugu Namavali",
    language: "Telugu",
    pdfPath: null, // Place exported file at /pdf/koti-archana-telugu.pdf
  },
  {
    id: "kannadanamavali",
    anchorLabel: "Koti Archanai Kannada",
    title: "Kannada Namavali",
    language: "Kannada",
    pdfPath: null, // Place exported file at /pdf/koti-archana-kannada.pdf
  },
  {
    id: "malayalamnamavali",
    anchorLabel: "Koti Archanai Malayalam",
    title: "Malayalam Namavali",
    language: "Malayalam",
    pdfPath: null, // Place exported file at /pdf/koti-archana-malayalam.pdf
  },
];
