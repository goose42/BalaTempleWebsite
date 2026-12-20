import type { Localized } from "./types";

/**
 * All interface copy for the site. Every value must have an English and a
 * Tamil variant so the language toggle never leaves a mixed-language page.
 */
export const UI = {
  skipToContent: {
    en: "Skip to Main Content",
    ta: "முதன்மை உள்ளடக்கத்திற்குச் செல்",
  },
  language: {
    en: "Language",
    ta: "மொழி",
  },
  english: {
    en: "English",
    ta: "ஆங்கிலம்",
  },
  tamil: {
    en: "Tamil",
    ta: "தமிழ்",
  },
  pending: {
    label: {
      en: "<TO BE ADDED>",
      ta: "<சேர்க்க வேண்டியது>",
    },
    title: {
      en: "This item is pending and will be added later.",
      ta: "இந்த உருப்படி நிலுவையில் உள்ளது; பின்னர் சேர்க்கப்படும்.",
    },
  },
  nav: {
    home: { en: "Home", ta: "முகப்பு" },
    aboutTemple: { en: "About Temple", ta: "ஆலயம் பற்றி" },
    kotiArchana: { en: "Koti Archana", ta: "கோடி அர்ச்சனை" },
    events: { en: "Events", ta: "நிகழ்வுகள்" },
    gallery: { en: "Gallery", ta: "படத்தொகுப்பு" },
    newsroom: { en: "Newsroom", ta: "செய்திகள்" },
    contactUs: { en: "Contact Us", ta: "தொடர்பு கொள்ள" },
  },
  header: {
    tagline: { en: "Maraimalai Nagar", ta: "மறைமலைநகர்" },
    openMenu: { en: "Open menu", ta: "மெனுவைத் திற" },
    closeMenu: { en: "Close menu", ta: "மெனுவை மூடு" },
    menu: { en: "Menu", ta: "மெனு" },
    mainNavigation: { en: "Main navigation", ta: "முதன்மை வழிசெலுத்தல்" },
  },
  footer: {
    phone: { en: "Phone", ta: "தொலைபேசி" },
    contributions: { en: "Contributions", ta: "நன்கொடைகள்" },
    bankTransfer: {
      en: "Bank Transfer (IMPS/NEFT/RTGS) & UPI",
      ta: "வங்கிப் பணப் பரிமாற்றம் (IMPS/NEFT/RTGS) & UPI",
    },
    accountName: { en: "Account / Trust Name", ta: "கணக்கு / அறக்கட்டளை பெயர்" },
    bankBranch: { en: "Bank & Branch", ta: "வங்கி & கிளை" },
    ifscAccount: { en: "IFSC / Account No", ta: "IFSC / கணக்கு எண்" },
    upi: { en: "GPay / Paytm / UPI", ta: "GPay / Paytm / UPI" },
    rights: { en: "All rights reserved.", ta: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." },
  },
  home: {
    welcome: { en: "Welcome to", ta: "வருக" },
    templeTiming: { en: "Temple Timing", ta: "ஆலய நேரம்" },
    dyanaSloga: { en: "Dyana Sloga", ta: "தியான ஸ்லோகம்" },
    avatar: { en: "Sri Bala's Avatar", ta: "ஸ்ரீ பாலாவின் அவதாரம்" },
    ebook: {
      en: "Saikrithi Sangraha e-Book",
      ta: "சைக்கிரிதி சங்கிரக இ-புத்தகம்",
    },
    upcomingEvents: { en: "Upcoming Events", ta: "வரவிருக்கும் நிகழ்வுகள்" },
    dasaraTitle: { en: "Dasara 2025 Invitation", ta: "தசரா 2025 அழைப்பிதழ்" },
    dasaraNote: {
      en: "Note: Flyer images are mirrored from the current live Wix site. Confirm updated festival notices and official bank/UPI details in follow-up updates.",
      ta: "குறிப்பு: அழைப்பிதழ் படங்கள் தற்போதைய விக்ஸ் தளத்திலிருந்து எடுக்கப்பட்டவை. புதுப்பிக்கப்பட்ட விழா அறிவிப்புகள் மற்றும் அதிகாரப்பூர்வ வங்கி/UPI விவரங்களை அடுத்த புதுப்பிப்புகளில் உறுதிப்படுத்தவும்.",
    },
    flyerEn: {
      en: "Dasara 2025 Invitation Flyer",
      ta: "தசரா 2025 அழைப்பிதழ்",
    },
    flyerTa: {
      en: "Dasara 2025 Invitation Flyer",
      ta: "தசரா 2025 ஆண்டு விழா அழைப்பிதழ்",
    },
    upcomingDescription: {
      en: "Listed here are upcoming events at the temple. You can also view all recurring poojas and scheduled events for the next few months by clicking the link below.",
      ta: "ஆலயத்தில் நடைபெறும் வரவிருக்கும் நிகழ்வுகள் இங்கே பட்டியலிடப்பட்டுள்ளன. அடுத்த சில மாதங்களுக்கான அனைத்து வழக்கமான பூஜைகள் மற்றும் திட்டமிடப்பட்ட நிகழ்வுகளைக் கீழே உள்ள இணைப்பைக் கிளிக் செய்து பார்க்கலாம்.",
    },
    noEvents: { en: "No events at the moment", ta: "தற்போது நிகழ்வுகள் இல்லை" },
    seeAllEvents: { en: "See All Events", ta: "அனைத்து நிகழ்வுகளையும் பார்" },
  },
  about: {
    title: { en: "About Temple", ta: "ஆலயம் பற்றி" },
    history: { en: "History", ta: "வரலாறு" },
    sannadhis: { en: "Sannadhis", ta: "சன்னிதிகள்" },
    ashtotram: { en: "Ashtotram", ta: "அஷ்டோத்திரம்" },
    sectionsNav: { en: "About Temple sections", ta: "ஆலயம் பற்றிய பகுதிகள்" },
  },
  kotiArchana: {
    title: {
      en: "Sri Bala TripuraSundari Koti Archana",
      ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி கோடி அர்ச்சனை",
    },
    sectionsNav: { en: "Koti Archana sections", ta: "கோடி அர்ச்சனை பகுதிகள்" },
    duration: { en: "Duration", ta: "கால அளவு" },
    downloadPdf: { en: "Download PDF", ta: "PDF பதிவிறக்கு" },
    audioUnsupported: {
      en: "Your browser does not support the audio element.",
      ta: "உங்கள் உலாவி ஒலிக் கூறை ஆதரிக்கவில்லை.",
    },
    audioPlaceholder: {
      en: "Audio player placeholder — once the MP3 file is exported from Wix (or hosted on Cloudflare R2 / object storage), set audioPath in src/data/koti-archana.ts.",
      ta: "ஒலி இயக்கி இடம் — விக்ஸிலிருந்து MP3 கோப்பு ஏற்றுமதி செய்யப்பட்டதும் (அல்லது Cloudflare R2 / பொருள் சேமிப்பகத்தில் வழங்கப்பட்டதும்), src/data/koti-archana.ts இல் audioPath என்பதை அமைக்கவும்.",
    },
    pdfPlaceholder: {
      en: "The original Wix PDF File Viewer widget is now deprecated/unavailable on the live site. Place the recovered PDF under public/pdf/ and update src/data/koti-archana.ts.",
      ta: "அசல் விக்ஸ் PDF கோப்பு காட்டி இப்போது தளத்தில் இல்லை. மீட்டெடுக்கப்பட்ட PDF-ஐ public/pdf/ கீழ் வைத்து src/data/koti-archana.ts ஐப் புதுப்பிக்கவும்.",
    },
    pendingAudio: {
      en: "Export MP3 recording from Wix",
      ta: "விக்ஸிலிருந்து MP3 பதிவை ஏற்றுமதி செய்யவும்",
    },
    pendingPdf: {
      en: "PDF unavailable on legacy Wix viewer",
      ta: "பழைய விக்ஸ் காட்சியில் PDF கிடைக்கவில்லை",
    },
    bannerAlt: {
      en: "Sri Bala TripuraSundari Koti Archana",
      ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி கோடி அர்ச்சனை",
    },
  },
  events: {
    title: { en: "Key Events at the Temple", ta: "ஆலயத்தின் முக்கிய நிகழ்வுகள்" },
    sectionsNav: { en: "Events sections", ta: "நிகழ்வுப் பகுதிகள்" },
    navavarana: { en: "Navavarana Pooja", ta: "நவாவரண பூஜை" },
    templeEvents: { en: "Temple Events", ta: "ஆலய நிகழ்வுகள்" },
    upcomingEvents: { en: "Upcoming Events", ta: "வரவிருக்கும் நிகழ்வுகள்" },
    navavaranaTitle: { en: "Pournami Navavarana Pooja", ta: "பௌர்ணமி நவாவரண பூஜை" },
    navavaranaSubtitle: {
      en: "Sri Vidya Navavarana Pooja",
      ta: "ஸ்ரீவித்யா நவாவரண பூஜை",
    },
    navavaranaDescription: {
      en: "Conducted on every Pournami day by Sri K.M. Subramanian (Adyar). Read the full write-up explaining the significance of Sri Vidya Navavarana Pooja in the Newsroom.",
      ta: "ஒவ்வொரு பௌர்ணமி நாளிலும் ஸ்ரீ கே.எம். சுப்ரமணியன் (அடையார்) அவர்களால் நடத்தப்படுகிறது. ஸ்ரீவித்யா நவாவரண பூஜையின் மகத்துவத்தை விளக்கும் முழு கட்டுரையை செய்திகளில் படிக்கவும்.",
    },
    readDetails: { en: "Read Details", ta: "விவரங்களைப் படி" },
    comingUp: { en: "Events Coming Up", ta: "வரவிருக்கும் நிகழ்வுகள்" },
    noEvents: { en: "No events at the moment", ta: "தற்போது நிகழ்வுகள் இல்லை" },
    noEventsNote: {
      en: "Live RSVP confirmations & an admin calendar editor can be added in a follow-up update.",
      ta: "நேரடி RSVP உறுதிப்படுத்தல்கள் & நிர்வாக நாட்காட்டி எடிட்டர் அடுத்த புதுப்பிப்பில் சேர்க்கப்படும்.",
    },
    pastSummary: {
      en: "Past Events Archive Summary (66 events from April 2022 – September 2024)",
      ta: "கடந்த நிகழ்வுகள் காப்பகச் சுருக்கம் (ஏப்ரல் 2022 – செப்டம்பர் 2024 வரை 66 நிகழ்வுகள்)",
    },
    pastNote: {
      en: "Migrated summary of the free-RSVP event categories previously listed in Wix Events:",
      ta: "விக்ஸ் நிகழ்வுகளில் முன்பு பட்டியலிடப்பட்ட இலவச-RSVP நிகழ்வு வகைகளின் இடமாற்றப்பட்ட சுருக்கம்:",
    },
  },
  gallery: {
    title: { en: "Gallery", ta: "படத்தொகுப்பு" },
    description: {
      en: "Festival alankarams, anniversary celebrations, and file photos from the temple.",
      ta: "விழா அலங்காரங்கள், ஆண்டு விழாக் கொண்டாட்டங்கள் மற்றும் ஆலயத்தின் பழைய புகைப்படங்கள்.",
    },
    albumsNav: { en: "Gallery albums", ta: "படத்தொகுப்பு தொகுப்புகள்" },
    allAlbums: { en: "All Albums", ta: "அனைத்து தொகுப்புகள்" },
    previous: { en: "Previous item", ta: "முந்தைய உருப்படி" },
    next: { en: "Next item", ta: "அடுத்த உருப்படி" },
    closeLightbox: { en: "Close lightbox", ta: "ஒளிப்பெட்டியை மூடு" },
    close: { en: "Close", ta: "மூடு" },
    openYoutube: { en: "Open on YouTube", ta: "YouTube இல் திற" },
    videoFile: { en: "Video file", ta: "காணொளிக் கோப்பு" },
    pendingVideo: {
      en: "Export original MP4 video from Wix Media Manager",
      ta: "விக்ஸ் மீடியா மேலாளரிலிருந்து அசல் MP4 காணொளியை ஏற்றுமதி செய்யவும்",
    },
  },
  newsroom: {
    title: { en: "Newsroom", ta: "செய்திகள்" },
    description: {
      en: "Articles, spiritual insights, and updates from the temple.",
      ta: "ஆலயச் செய்திகள், ஆன்மிகக் கட்டுரைகள் மற்றும் புதுப்பிப்புகள்.",
    },
    filteringBy: { en: "Filtering by tag:", ta: "குறிச்சொல் மூலம் வடிகட்டுகிறது:" },
    clearFilter: { en: "Clear filter", ta: "வடிகட்டியை அழி" },
    updated: { en: "Updated", ta: "புதுப்பிக்கப்பட்டது" },
    readArticle: { en: "Read Article →", ta: "கட்டுரையைப் படி →" },
    recentPosts: { en: "Recent Posts", ta: "சமீபத்திய இடுகைகள்" },
    archive: { en: "Archive", ta: "காப்பகம்" },
    february2018: { en: "February 2018", ta: "பிப்ரவரி 2018" },
    searchByTags: { en: "Search By Tags", ta: "குறிச்சொற்கள் மூலம் தேடு" },
    back: { en: "← Back to Newsroom", ta: "← செய்திகளுக்குத் திரும்பு" },
    tags: { en: "Tags", ta: "குறிச்சொற்கள்" },
    articleNotFound: { en: "Article Not Found", ta: "கட்டுரை கிடைக்கவில்லை" },
  },
  contact: {
    title: { en: "Contact Us", ta: "தொடர்பு கொள்ள" },
    getDirections: { en: "Get Directions", ta: "வழிகாட்டல் பெறு" },
    covidEtiquettes: { en: "Covid Etiquettes", ta: "கோவிட் நடைமுறைகள்" },
    phone: { en: "Phone", ta: "தொலைபேசி" },
    email: { en: "Email", ta: "மின்னஞ்சல்" },
    openMaps: { en: "Open Maps →", ta: "வரைபடத்தைத் திற →" },
    location: { en: "Sattamangalam, Maraimalai Nagar", ta: "சட்டமங்கலம், மறைமலைநகர்" },
    contributions: { en: "Contributions & Donations", ta: "நன்கொடைகள் & தானங்கள்" },
    contributionsNote: {
      en: "Official bank account, IFSC, UPI ID, and QR code will be confirmed and added here.",
      ta: "அதிகாரப்பூர்வ வங்கிக் கணக்கு, IFSC, UPI ஐடி மற்றும் QR குறியீடு உறுதிசெய்யப்பட்டு இங்கே சேர்க்கப்படும்.",
    },
    accountName: { en: "Account / Trust Name", ta: "கணக்கு / அறக்கட்டளை பெயர்" },
    bankBranch: { en: "Bank & Branch", ta: "வங்கி & கிளை" },
    ifsc: { en: "IFSC Code", ta: "IFSC குறியீடு" },
    accountNumber: { en: "Account Number", ta: "கணக்கு எண்" },
    upi: { en: "UPI / GPay / Paytm", ta: "UPI / GPay / Paytm" },
    covidPendingDetail: {
      en: "Confirm whether this section is still needed",
      ta: "இந்தப் பகுதி இன்னும் தேவையா என்பதை உறுதிப்படுத்தவும்",
    },
    covidText: {
      en: "Placeholder section preserved 1:1 from the Wix Contact Us page anchor. Update with visitor etiquette guidelines or remove if no longer required.",
      ta: "விக்ஸ் தொடர்பு பக்கம் அடையாளத்திலிருந்து அப்படியே பாதுகாக்கப்பட்ட இடப்பெயர் பகுதி. பார்வையாளர் நடைமுறை வழிகாட்டுதல்களுடன் புதுப்பிக்கவும் அல்லது தேவையில்லை என்றால் நீக்கவும்.",
    },
    mapTitle: {
      en: "Map showing Sri BalaTripuraSundari Temple location",
      ta: "ஸ்ரீ பாலாத்ரிபுரசுந்தரி ஆலய அமைவிடத்தைக் காட்டும் வரைபடம்",
    },
  },
} as const satisfies Record<string, unknown>;

export type UIKey = keyof typeof UI;
export type LocalizedTextValue = Localized;
