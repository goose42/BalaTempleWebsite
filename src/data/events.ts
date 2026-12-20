import type { Localized } from "@/i18n/types";

export interface TempleEvent {
  slug: string;
  title: Localized;
  dateIso: string; // e.g. "2026-10-15T09:00:00+05:30"
  endDateIso?: string;
  description: Localized;
  location: Localized;
  image?: string;
  rsvpEnabled?: boolean;
}

export const RECURRING_TEMPLE_EVENTS: Localized[] = [
  {
    en: "Nithya pooja in the mornings and evenings on all days",
    ta: "அனைத்து நாட்களிலும் காலை மற்றும் மாலை நித்திய பூஜை",
  },
  {
    en: "Vishesha pooja for Bala Vinayagar on all Sankata hara chathurthi days",
    ta: "அனைத்து சங்கடஹர சதுர்த்தி நாட்களிலும் பால விநாயகருக்கு விசேஷ பூஜை",
  },
  {
    en: "Vishesha pooja for Bala Subramaniar on all Krithigai days",
    ta: "அனைத்து கிருத்திகை நாட்களிலும் பால சுப்ரமணியருக்கு விசேஷ பூஜை",
  },
  {
    en: "Vishesha pooja for Bala TripuraSundari on all Pournami days",
    ta: "அனைத்து பௌர்ணமி நாட்களிலும் பால திரிபுரசுந்தரிக்கு விசேஷ பூஜை",
  },
  {
    en: "Vishesha pooja on all Fridays of Aadi month",
    ta: "ஆடி மாதத்தின் அனைத்து வெள்ளிக்கிழமைகளிலும் விசேஷ பூஜை",
  },
  {
    en: "Vishesha pooja during Pooram Nakshatra of Aadi month",
    ta: "ஆடி மாத பூரம் நட்சத்திரத்தில் விசேஷ பூஜை",
  },
  {
    en: "Vishesha pooja on all Fridays of Thai month",
    ta: "தை மாதத்தின் அனைத்து வெள்ளிக்கிழமைகளிலும் விசேஷ பூஜை",
  },
  {
    en: "Mahaabhishekam and Vishesha pooja on all the days of Navaratri",
    ta: "நவராத்திரியின் அனைத்து நாட்களிலும் மகாபிஷேகம் மற்றும் விசேஷ பூஜை",
  },
  {
    en: "Milk abhishekam and Vishesha pooja for Bala Subramaniar on Thai Poosam day",
    ta: "தைப்பூசம் நாளில் பால சுப்ரமணியருக்கு பால் அபிஷேகம் மற்றும் விசேஷ பூஜை",
  },
  {
    en: "Samvatsara Abhishekam during Makam Nakshatra of Thai month – Anniversary Date",
    ta: "தை மாத மகம் நட்சத்திரத்தில் சம்வத்சர அபிஷேகம் – ஆண்டு விழா நாள்",
  },
  {
    en: "Vishesha pooja for Bala Vinayagar on Ganesh Chathurthi day",
    ta: "விநாயக சதுர்த்தி நாளில் பால விநாயகருக்கு விசேஷ பூஜை",
  },
];

// Matches the live Wix site state (currently no upcoming events after Sep 2024).
// Add future events here — or connect a CMS/DB in a follow-up.
export const UPCOMING_EVENTS: TempleEvent[] = [];

// Summary of historical event categories archived from the legacy Wix Events sitemap
// (66 past RSVP pages, April 2022 – September 2024).
export const PAST_EVENT_SUMMARY: { name: Localized; count: number }[] = [
  { name: { en: "Krithigai Vishesha Pooja", ta: "கிருத்திகை விசேஷ பூஜை" }, count: 16 },
  { name: { en: "Pournami Vishesha Pooja", ta: "பௌர்ணமி விசேஷ பூஜை" }, count: 16 },
  { name: { en: "Sankata Hara Chathurthi", ta: "சங்கடஹர சதுர்த்தி" }, count: 15 },
  { name: { en: "Chathurthi", ta: "சதுர்த்தி" }, count: 4 },
  { name: { en: "Aadi Friday / Vishesha Pooja", ta: "ஆடி வெள்ளி / விசேஷ பூஜை" }, count: 5 },
  { name: { en: "Samvatsara Abhishekam", ta: "சம்வத்சர அபிஷேகம்" }, count: 2 },
  { name: { en: "Thai Friday Vishesha Pooja", ta: "தை வெள்ளி விசேஷ பூஜை" }, count: 2 },
  { name: { en: "Vijayadasami", ta: "விஜயதசமி" }, count: 1 },
  { name: { en: "Saraswathi Pooja", ta: "சரஸ்வதி பூஜை" }, count: 1 },
  { name: { en: "Aadi Pooram", ta: "ஆடி பூரம்" }, count: 1 },
  { name: { en: "Dasara Stars", ta: "தசரா நட்சத்திரங்கள்" }, count: 1 },
  { name: { en: "Vinayaga Chathurthi", ta: "விநாயக சதுர்த்தி" }, count: 1 },
  { name: { en: "Thai Poosam", ta: "தைப்பூசம்" }, count: 1 },
];
