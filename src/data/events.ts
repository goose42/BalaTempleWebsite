export interface TempleEvent {
  slug: string;
  title: string;
  dateIso: string; // e.g. "2026-10-15T09:00:00+05:30"
  endDateIso?: string;
  description: string;
  location: string;
  image?: string;
  rsvpEnabled?: boolean;
}

export const RECURRING_TEMPLE_EVENTS: string[] = [
  "Nithya pooja in the mornings and evenings on all days",
  "Vishesha pooja for Bala Vinayagar on all Sankata hara chathurthi days",
  "Vishesha pooja for Bala Subramaniar on all Krithigai days",
  "Vishesha pooja for Bala TripuraSundari on all Pournami days",
  "Vishesha pooja on all Fridays of Aadi month",
  "Vishesha pooja during Pooram Nakshatra of Aadi month",
  "Vishesha pooja on all Fridays of Thai month",
  "Mahaabhishekam and Vishesha pooja on all the days of Navaratri",
  "Milk abhishekam and Vishesha pooja for Bala Subramaniar on Thai Poosam day",
  "Samvatsara Abhishekam during Makam Nakshatra of Thai month – Anniversary Date",
  "Vishesha pooja for Bala Vinayagar on Ganesh Chathurthi day",
];

// Matches the live Wix site state (currently no upcoming events after Sep 2024).
// Add future events here — or connect a CMS/DB in a follow-up.
export const UPCOMING_EVENTS: TempleEvent[] = [];

// Summary of historical event categories archived from the legacy Wix Events sitemap
// (66 past RSVP pages, April 2022 – September 2024).
export const PAST_EVENT_SUMMARY = [
  { name: "Krithigai Vishesha Pooja", count: 16 },
  { name: "Pournami Vishesha Pooja", count: 16 },
  { name: "Sankata Hara Chathurthi", count: 15 },
  { name: "Chathurthi", count: 4 },
  { name: "Aadi Friday / Vishesha Pooja", count: 5 },
  { name: "Samvatsara Abhishekam", count: 2 },
  { name: "Thai Friday Vishesha Pooja", count: 2 },
  { name: "Vijayadasami", count: 1 },
  { name: "Saraswathi Pooja", count: 1 },
  { name: "Aadi Pooram", count: 1 },
  { name: "Dasara Stars", count: 1 },
  { name: "Vinayaga Chathurthi", count: 1 },
  { name: "Thai Poosam", count: 1 },
];
