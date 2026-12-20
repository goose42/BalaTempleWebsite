import type { Localized } from "@/i18n/types";

export interface PostTag {
  id: string;
  label: Localized;
}

export interface BlogPost {
  slug: string;
  legacyPath: string;
  title: Localized;
  publishedAt: string;
  updatedAt: string;
  readTime: Localized;
  excerpt: Localized;
  tags: PostTag[];
  image: string | null;
  paragraphs: Localized[];
}

const tag = (id: string, en: string, ta: string): PostTag => ({
  id,
  label: { en, ta },
});

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "sri-balavin-avataram",
    title: { en: "Sri Bala's Avatar", ta: "ஸ்ரீ பாலாவின் அவதாரம்" },
    publishedAt: "2018-02-25",
    updatedAt: "2021-01-08",
    readTime: { en: "1 min read", ta: "1 நிமிட வாசிப்பு" },
    excerpt: {
      en: "Long ago there lived an asura named Pandasura who caused endless trouble to the devas. All the devas gathered to find a way to destroy him...",
      ta: "முன்னொரு காலத்தில் பண்டாசுரன் என்னும் அசுரன் ஒருவன் இருந்தான். அவன் தேவர்களுக்கு அளவற்ற தொல்லைகள் தந்து வந்தான். தேவர்கள் அனைவரும் சேர்ந்து அவ்வசுரனை மாய்த்தொழி...",
    },
    tags: [
      tag("avataram", "Avatar", "அவதாரம்"),
      tag("bala", "Bala", "பாலா"),
      tag("rajarajeswari", "Rajarajeswari", "ராஜராஜேஸ்வரி"),
    ],
    image: null,
    paragraphs: [
      {
        en: "Long ago there lived an asura named Pandasura. He caused endless trouble to the devas. All the devas gathered and sought a way to destroy him. They assembled and prepared a great yaga in a sacrificial fire. When the final offering (purnahuti) was made into the fire of the yaga kunda, Mother Sri Rajarajeswari rose from it. All the devas praised and worshipped her, rejoicing that the Goddess had incarnated to slay Pandasura.",
        ta: "முன்னொரு காலத்தில் பண்டாசுரன் என்னும் அசுரன் ஒருவன் இருந்தான். அவன் தேவர்களுக்கு அளவற்ற தொல்லைகள் தந்து வந்தான். தேவர்கள் அனைவரும் சேர்ந்து அவ்வசுரனை மாய்த்தொழிக்க வழிதேடினர். தேவர்கள் ஒன்றுகூடி யாககுண்டம் அமைத்து பெரும் யாகம் செய்தனர். சித் அக்னி குண்டம் எனும் அவ்யாககுண்டத்தில் பூர்ணாஹுதி செய்தபோது அன்னை ஸ்ரீராஜராஜேஸ்வரி உதித்துஎழுந்தாள். தேவர்கள் அனைவரும் அவளை துதித்துப் பாடி வணங்கினர். பண்டாசுரனை வதைக்க அம்பாள் அவதரித்தாள் என மகிழ்ந்தனர்.",
      },
      {
        en: "Hearing of this, Pandasura sent his thirty sons to war, and Mother Lalitha created from herself a nine-year-old girl, Bala Tripurasundari. She is like the fourth eye of the Mother; she dwells beside her like the Mother's very breath. Seated on a fully blossomed red lotus, she illuminates all directions with the radiance of her body. In her hands she holds a manuscript and a rosary, and she grants refuge and boons.",
        ta: "இதைக் கேள்வியுற்ற பண்டாசுரன் தனது முப்பது புத்திரர்களை யுத்ததிற்கு அனுப்பவும், அன்னை லலிதா தன்னிலிருந்து 9 வயது சிறுமியாக பாலாதிரிபுரசுந்தரியைத் தோற்றுவித்தாள். அவள் அன்னையின் நான்காவது கண் போன்றவள். அன்னையின் மூச்சுகாற்று போன்று அவளருகில் வசிப்பவள். பூரணமாக விரிந்த செந்தாமரையில் வீற்றிருந்து தன் உடல் தேஜஸ்ஸினால் அனைத்து திக்குகளையும் செம்மையாக ஒளி பெற செய்பவள். கரங்களில், சுவடி, ஜபமாலை ஏந்தி அபயமும், வரமும் அளிப்பவள்.",
      },
      {
        en: "Mother Rajarajeswari gave her child Bala one armour from her own armoury, and a bow, arrows, a noose and other weapons from her own arsenal, and created a chariot of Karni from her sugarcane bow. The child Bala slew all thirty sons of Pandasura, drained Pandasura of his strength, and returned to her Mother with her army. Seeing her prowess in battle, the devas and all the holy ones were amazed and praised her with joy.",
        ta: "அன்னை ராஜராஜேஸ்வரி தன் குழந்தை பாலாவிற்கு தன் கவசத்திலிருந்து ஒருகவசமும், வில், அம்பு, பாசம்’ முதலானவைகளை தன் ஆயுதத்திலிருந்து கொடுத்து, தன் கரும்புவிலிருந்து கர்ணீ ரதத்தையும் தோற்றுவித்து கொடுத்தாள். குழந்தை பாலா பண்டபுத்திரர்கள் முப்பது பேரையும் வதம் செய்து பண்டாசுரனையும் பலமிழக்கச்செய்து, வீரஸாகஸங்களுடன் தன் அன்னையிடம் திரும்பினாள். அவளின் யுத்தத்திறமையைக் கண்டு தேவரும், மூவரும் யாவரும் வியந்து போற்றி மகிழ்ந்தனர்.",
      },
    ],
    legacyPath: "/single-post/2018/02/25/ஸ-ர-ப-ல-வ-ன-அவத-ரம",
  },
  {
    slug: "srividya-navavarana-pooja",
    title: {
      en: "Sri Vidya Navavarana Pooja",
      ta: "ஸ்ரீவித்யா நவாவர்ண பூஜை",
    },
    publishedAt: "2018-02-24",
    updatedAt: "2021-01-08",
    readTime: { en: "3 min read", ta: "3 நிமிட வாசிப்பு" },
    excerpt: {
      en: "Sri Vidya Navavarana Pooja is an extremely exalted form of worship. A seeker must receive Sri Vidya mantra initiations from a qualified guru through the proper channel...",
      ta: "ஸ்ரீவித்யா நவாவர்ண பூஜை என்பது ஒரு மிகச் சிறந்த பூஜை. சாதகன், தகுந்த ஒரு குரு மூலம் ஸ்ரீவித்யா பல மந்திர உபதேசங்கள் பெற்று, அந்த மந்திரங்களை நன்றாக சாதகம் செய்ய...",
    },
    tags: [
      tag("navavarna-pooja", "Navavarna Pooja", "நவாவர்ண பூஜை"),
      tag("srividya", "Srividya", "ஸ்ரீவித்யா"),
    ],
    image: null,
    paragraphs: [
      {
        en: "Sri Vidya Navavarana Pooja is an extremely exalted form of worship. A seeker must first receive many Sri Vidya mantra initiations from a qualified guru through the proper channel and practise those mantras well. Thereafter, having received the Sri Panchadashakshari / Maha Shodashi mantras from the guru, only those who have received the authority (peetadhikara) to perform this Navavarana Pooja can do so.",
        ta: "ஸ்ரீவித்யா நவாவர்ண பூஜை என்பது ஒரு மிகச் சிறந்த பூஜை. சாதகன், தகுந்த ஒரு குரு மூலம் ஸ்ரீவித்யா பல மந்திர உபதேசங்கள் பெற்று, அந்த மந்திரங்களை நன்றாக சாதகம் செய்யவேண்டும். அதன் பின்னர், அவரிடமிருந்து ஸ்ரீ பஞ்சதசாக்ஷரி / மஹா ஷோடசி மந்திரங்கள் உபதேசம் பெற்று, இந்த நவாவர்ண பூஜை செய்ய பீடாதிகாரம் பெற்றவர்களே இந்தப் பூஜையை செய்ய முடியும்.",
      },
      {
        en: "The speciality of this pooja is that the worshipper does not regard himself as a mere mortal soul but worships the Goddess with the conviction that he himself is Shiva. The Goddess who shines in his heart is invoked into the Sri Chakra or Meru used for worship; detailed worship is offered, and at the end the Goddess is made to return to his own heart. Thus the seeker comes to worship his own Self. This is a sublime state, and it is the very speciality of this pooja.",
        ta: "இந்த பூஜையின் விசேஷம், பூஜை செய்பவர், தான் ஒரு ஜீவன் என்ற பாவமற்று தானே சிவம் என்ற பாவனையுடன் அம்பிகையை பூஜிப்பதேயாகும். தன் ஹ்ருதயத்தில் விளங்கும் அம்பிகையை பூஜை செய்யும் ஸ்ரீசக்ரத்திலேயோ அல்லது மேருவிலேயோ ஆவாஹனம் செய்து, விவரமான பூஜைகள் செய்து, பூஜையின் முடிவில் தேவியை மீண்டும் தன் ஹ்ருதயத்திலேயே அமரச் செய்கிறபடியால், சாதகன், தன்னைத்தானேப் பூஜை செய்து கொள்ளும் நிலை ஏற்படுகிறது. இது ஒரு உயர்ந்த நிலை, அதுவே இந்த பூஜையின் விசேஷம்.",
      },
      {
        en: "Here now is a brief note on this pooja.",
        ta: "இனி இந்த பூஜையினைப் பற்றி ஒரு சிறு குறிப்பு.",
      },
      {
        en: "In Sri Vidya the guru is of foremost importance. Without the Guru Paduka mantra and the attendant deities who are the limbs and sub-limbs of the Goddess, Sri Vidya does not exist at all. Therefore, after entering the yaga mandala, performing tattvasamana, the Guru Paduka mantra prayoga, gandha pooja, pooja sankalpa and asana pooja, the seeker must not leave that seat until the pooja is complete. Then he must perform deha raksha and the prana pratishtha of the Meru. After that he performs various nyasas and makes himself worthy to worship the Goddess.",
        ta: "ஸ்ரீ வித்யையில் குரு மிகப் ப்ரதானம். குரு பாதுகா மந்த்ரமும் அம்பிகையின் அங்க உபாங்கமாக ப்ரத்யங்க தேவதைகளும் இல்லாமல் ஸ்ரீவித்யையே இல்லை. எனவே யாகமண்டல ப்ரவேசம் செய்து, தத்வாசமனம்,குருபாதுகா மந்த்ர ப்ரயோகம், கண்டா பூஜை, பூஜா சங்கல்பம், ஆசன பூஜை செய்து அமர்ந்துவிட்டால், பின்னர் பூஜை முடியும்வரை அந்த ஆசனத்திவிட்டு சாதகன் நகரக்கூடாது. பின்னர் தேஹ ரக்ஷை, மேரு ப்ராணப்ரதிஷ்டை செய்யவேண்டும். அதன் பின்னர் பல விதமான ந்யாஸங்கள் செய்து, அம்பிகையை பூஜை செய்ய தகுதி உள்ளவராக ஆக்கிக் கொள்ளவேண்டும்.",
      },
      {
        en: "Next, the panchapatra, conch and the special arghya vessel are worshipped in their respective places, and then the guru is worshipped.",
        ta: "பின்னர் பஞ்சபாத்ரம், சங்கு, விசேஷ அர்க்ய பாத்ரம் இவைகளை அதன் அதனிடத்தில் பூஜை செய்து வைத்து குருவைப் பூஜை செய்ய வேண்டும்.",
      },
      {
        en: "Then the seeker invokes the Mother from his heart into the Sri Chakra or the Meru and offers her the Shodasha Upachara (sixteen forms of service). After this, Ganapati, Surya, Mahavishnu and Paramasiva are worshipped in their respective places with incense, lamp, naivedya, tamboola and camphor arati.",
        ta: "பிறகு அம்பிகையை சாதகன் , தன் ஹ்ருதயத்திலிருந்து அம்பாளை ஸ்ரீசக்ரத்திலேயோ அல்லது மேருவிலேயோ ஆவாஹனம் செய்து, அம்பாளுக்கு சதுஷஷ்டியபசார பூஜை செய்ய வேண்டும். இதன் பின்னர் கணபதி, சூர்யன், மஹாவிஷ்ணு, பரமசிவன் ஆகியோரை அவரவருக்கு உண்டான இடத்தில் தூப, தீப, நைவேத்ய, தாம்பூல மற்றும் கற்பூர நீராஜனத்துடன் பூஜை செய்யவேண்டும்.",
      },
      {
        en: "The tithi nitya pooja and the guru mandala pooja follow.",
        ta: "திதி நித்யா பூஜை, மற்றும் குரு மண்டல பூஜை இதன் பின்னர் வருபவையாகும்.",
      },
      {
        en: "The nine avarana poojas then follow in sequence. Each avarana is worshipped with incense, lamp, naivedya, tamboola and camphor arati.",
        ta: "ஒன்பது ஆவரண பூஜைகள் அதன் பின்னர் தொடரும். ஒவ்வொரு ஆவரணத்திற்கும் தூப, தீப, நைவேத்ய, தாம்பூல மற்றும் கற்பூர நீராஜனத்துடன் பூஜை செய்யவேண்டும்.",
      },
      {
        en: "After this, certain special poojas are to be performed.",
        ta: "இதன்பின்னர் சில விசேஷ பூஜைகள் செய்ய வேண்டும்.",
      },
      {
        en: "At this point the attendant deities, who are the limbs and sub-limbs of the Goddess, are also worshipped. Sri Bala is one of them. At that time the Sri Bala avarana is performed.",
        ta: "இந்த இடத்திலேயே அம்பிகையின் அங்க உபாங்கமாக ப்ரத்யங்க தேவதைகளுக்கும் பூஜை செய்ய வேண்டும். ஸ்ரீ பாலாவும் அவர்களில் ஒருவர். அந்த சமயத்தில் ஸ்ரீ பாலா ஆவரணம் செய்யப்படும்.",
      },
      {
        en: "In the Sri Bala avarana, first the moola mantra of Sri Bala and the moola mantra of Sri Ganapati are chanted. Then the seeker invokes Sri Bala from his heart into the Sri Chakra or Meru and offers upachara poojas. Sri Bala is worshipped with incense, lamp, naivedya, tamboola and camphor arati. Six avarana poojas are performed for Sri Bala.",
        ta: "ஸ்ரீ பாலா ஆவரண்த்தில், முதலில் ஸ்ரீ பாலா மூல மந்திர ஜபம், ஸ்ரீ கணபதி மூல மந்திர ஜபம் செய்து, ஸ்ரீ பாலாவை சாதகன் , தன் ஹ்ருதயத்திலிருந்து அம்பாளை ஸ்ரீசக்ரத்திலேயோ அல்லது மேருவிலேயோ ஆவாஹனம் செய்து, அம்பாளுக்கு உபசார பூஜைகள் செய்ய வேண்டும். ஸ்ரீ பாலாவுக்கு தூப, தீப, நைவேத்ய, தாம்பூல மற்றும் கற்பூர நீராஜனத்துடன் பூஜை செய்யவேண்டும். ஸ்ரீ பாலாவுக்கு 6 ஆவரண பூஜைகள் செய்யவேண்டும்.",
      },
      {
        en: "Thereafter the Sri Bala Sahasranamavali, Sri Lalitha Sahasranamavali and Sri Lalitha Trishati archanas are completed, followed by incense, lamp, naivedya, camphor tamboola and camphor arati. Bali pooja, stotra, kanya, sumangali and vaduka poojas are then performed.",
        ta: "பின்னர், ஸ்ரீ பாலா ஸஹஸ்ர நாமாவளி, ஸ்ரீ லலிதா ஸஹஸ்ர நாமாவளி, ஸ்ரீ லலிதா த்ரிசதி அர்ச்சனைகள் செய்து முடித்து தூப, தீப, நைவேத்ய, கற்பூர தாம்பூல, கற்பூர நீராஜனம் செய்யவேண்டும். பலி பூஜை, ஸ்தோத்ரம், கன்யா, சுவாசினி மற்றும் வடுக பூஜைகள் தொடர்ந்து செய்யவேண்டும்.",
      },
      {
        en: "After this, pooja samarpana is offered; the Goddess is made to return from the Meru to the seeker's own heart, and the pooja concludes with samarpana and achamana.",
        ta: "இதன் பின்னர் பூஜா சமர்ப்பணம் செய்து, மேருவிலிருந்து தேவியை மீண்டும் தன் ஹ்ருதயத்திலேயே அமரச் செய்து, பூஜையை சமர்ப்பணம் செய்து ஆசமனம் செய்து முடிக்க வேண்டும்.",
      },
      {
        en: "The benefits of performing this pooja:",
        ta: "இந்த பூஜை செய்வதின் பலன்கள் –",
      },
      {
        en: "This pooja takes place only by the grace of the Goddess — for the one who performs it, for the one who arranges it, and even for the one who witnesses it.",
        ta: "இப்பூஜை செய்பவருக்கும், அதை செய்விக்க ஏற்பாடு செய்பவருக்கும், மற்றும் அதைப் பார்ப்பதற்கும், அம்பிகையின் அருள் இருந்தால் மட்டுமே அது நடக்கும்.",
      },
      {
        en: "There is not the slightest doubt that one who arranges this pooja even once will receive every auspiciousness and the grace of the Goddess, and live a life of dignity and prosperity.",
        ta: "இப்பூஜையை ஒரு முறை நடத்த ஏற்பாடு செய்பவர் வாழ்வில் எல்லா நலங்களும் அம்பிகையின் அருளும் பெற்று சீரும் சிறப்பாக வாழ்வர் என்பதில் சிறிதும் சந்தேகமில்லை.",
      },
      {
        en: "Obstacles to marriage are removed; obstacles to childbirth are removed",
        ta: "திருமணத் தடைகள் விலக, குழந்தைப் பேறு தடைகள் விலக",
      },
      { en: "Good employment is obtained", ta: "நல்ல வேலை கிடைக்க" },
      {
        en: "Diseases are cured and the many troubles of life depart",
        ta: "நோய்கள் தீர, வாழ்வின் பலவிதமான தொல்லைகள் நீங்க",
      },
      { en: "Well-being of children,", ta: "குழந்தைகள் நலம்," },
      {
        en: "Educational growth of children,",
        ta: "குழந்தைகள் கல்வி வளம்,",
      },
      {
        en: "Excellence in various arts",
        ta: "பல்வேறு கலைகளில் சிறந்து விளங்க",
      },
      { en: "Family well-being", ta: "குடும்ப நலம்" },
      {
        en: "If this pooja is performed and prayers are offered for all the above, they will certainly be fulfilled.",
        ta: "மேற்கூறிய எல்லாம் வேண்டியும் இந்த பூஜை செய்து வேண்டிக் கொண்டால் கண்டிப்பாக நிறைவேறும்.",
      },
      {
        en: "The glory of the Navavarana Pooja and its prasadam.",
        ta: "நவாவரண பூஜை, பிரசாதம் மகிமை.",
      },
      {
        en: "The Sri Chakra is the very means by which human suffering is removed and the Mother's complete grace is bestowed. Sri Lalitha Maha Tripurasundari, the Rajarajeswari who protects the world, dwells in the Mahameru. The form of the Mahameru itself is inscribed in the Sri Chakra. The great Shakti is worshipped through mantra, yantra and tantra; these three are the three corners of the triangle. The Devi Purana declares that worship of the Sri Chakra is the best way to receive the Mother's grace.",
        ta: "மனிதர்களின் துயர்களை நீக்கி அவர்களுக்கு அன்னையின் பரிபூரண அருளினை அளிக்கும் உபாயமே ஸ்ரீசக்கரம். உலகை ரட்சிக்கும் நாயகியான ராஜராஜேஸ்வரியான ஸ்ரீமத் லலிதாம்பிகை மகாமேருவில் உறைபவள்.மகாமேருவின் உருவையே ஸ்ரீசக்கரத்தில் பொறிக்கிறார்கள். மகாசக்தியை மந்திரம், எந்திரம், தந்திரத்தால் வழிபடுவர். இம்மூன்றும் முக்கோணத்தின் மூன்று மூலைகள். அன்னையின் அருளைப் பெற, ஸ்ரீசக்கர வழிபாடே சிறந்தது என்கிறது தேவி புராணம்!!!",
      },
      {
        en: "The three times and the three great deities are all manifestations of the Mother. For this reason, Tripurasundari is worshipped through the Sri Chakra, which is consecrated by the Mahameru through mantra, yantra and tantra. This Sri Chakra is foremost among all chakras. Therefore the great spiritual masters call it the 'Sri Chakra Raja'. The method of worshipping the nine-tiered Sri Chakra is known as Navavarana.",
        ta: "முக்காலங்கள், மும்மூர்த்திகள் அனைத்தும்அன்னையின்அமைப்புகளே. இதன்பொருட்டே திரிபுரஸூந்தரியை மகாமேரு என்னும் மந்திரம், எந்திரம், தந்திரத்தால் பிரதிஷ்டை செய்யப்பட்ட ஸ்ரீசக்கரத்தின் மூலம் வழிபடு கின்றனர். அனைத்து விதமான சக்கரங்களுக்கும் தலையாயது இந்த ஸ்ரீசக்கரம். அதன்பொருட்டே ஸ்ரீசக்கரத்தினை `ஸ்ரீசக்கர ராஜ’ என்றே ஆன்மிகத்தில் சிறந்த மகான்கள் குறிப்பிடுவர். ஒன்பது நிலைகளைக் கொண்ட ஸ்ரீசக்ரத்தினைப் பூஜிக்கும் முறை நவா ஆவரணம் என அழைக்கப்படும்!!!",
      },
      {
        en: "First Avarana: Brihaspati (Jupiter) is the planetary lord of this avarana. Those who worship the first avarana gain lasting wealth, removal of obstacles, and increased intellectual strength.",
        ta: "முதல் ஆவரணம் இந்த ஆவரணத்தின் கிரகமாக வியாழ பகவான் விளங்குகிறார். முதல் ஆவரணத்தை வணங்குபவர்களுக்கு எல்லா செல்வங்களும் நிலைக்கும். தடைகள் நீங்கும். புத்தி பலம் கூடும்.",
      },
      {
        en: "Second Avarana: This is in the form of a lotus in which sixteen yoginis dwell. Evil thoughts of the mind are removed and the inner self is purified.",
        ta: "இரண்டாவது ஆவரணம் பதினாறு யோகினிகள் வாசம் செய்யும் தாமரைப் பூ ரூபம் இது. மனதின் தீய எண்ணங்கள் நீங்கும். அகம் தூய்மையாகும்.",
      },
      {
        en: "Third Avarana: The deities who focus the worshipper's mind are believed to dwell in eight lotus petals. They bestow on devotees the greatness of devotion.",
        ta: "மூன்றாவது ஆவரணம் பூஜிப்பவரின் மனதை ஒருமுகப்படுத்தும் தேவதைகள் எட்டு தாமரை இதழ்களில் வாசம் செய்வதாக ஐதீகம். இவர்கள் பக்தியின் மேன்மையை பக்தர்களுக்கு அளிப்பவர்கள்.",
      },
      {
        en: "Fourth Avarana: Fourteen yoginis dwell in this avarana. The Mother appears in the form of the moon. This avarana bestows the blessing of children.",
        ta: "நான்காவது ஆவரணம் இந்த ஆவரணத்தில் 14 யோகினிகள் வாசம் செய்கின்றனர். சந்திரன் வடிவில் அன்னை காட்சி தருவாள். புத்திர பாக்கியத்தை அளிக்கும் ஆவரணம் இது.",
      },
      {
        en: "Fifth Avarana: Ten yoginis dwell in ten corners. It grants physical and mental health.",
        ta: "ஐந்தாவது ஆவரணம் பத்து கோணங்களில் பத்து யோகினிகள் வாசம் செய்கின்றனர். உடல் ஆரோக்கியம், மன ஆரோக்கியம் தரும்.",
      },
      {
        en: "Sixth Avarana: In this avarana the Mother is in the form of the sun. It removes the darkness of jealousy and kindles the light of grace.",
        ta: "ஆறாவது ஆவரணம் அன்னை சூரியனின் உருவில் இருக்கும் ஆவரணம் இது. பொறாமை இருளை அகற்றி, அருளின் ஒளியை ஏற்ற உதவும்.",
      },
      {
        en: "Seventh Avarana: This avarana is presided over by Mercury. Worshipping it increases self-knowledge.",
        ta: "ஏழாவது ஆவரணம் புதன் கிரகம் அமையப்பெற்ற ஆவரணம். இந்த ஆவரணத்தை பூஜிப்பதின் மூலம் ஆத்ம ஞானம் பெருகும்.",
      },
      { en: "Eighth Avarana", ta: "எட்டாவது ஆவரணம்" },
      {
        en: "This is the avarana where the Mother is seated as Maha Tripurasundari. The Goddess's four weapons — the goad, the noose, the sugarcane bow and the arrow — are worshipped in this avarana.",
        ta: "மகா திரிபுரஸூந்தரியாக அன்னை வீற்றிருக்கும் ஆவரணம் இது. அங்குசம், பாசம், கரும்பு வில் மற்றும் பாணம் ஆகிய அம்பாளின் நான்கு ஆயுதங்கள் இந்த ஆவரணத்தில் வழிபடப்படுகின்றன.",
      },
      {
        en: "Ninth Avarana: This avarana establishes supreme bliss. By worshipping this avarana, where Lalitha as Sri Kameswari and Kameswaran are seated, all auspiciousness arises. Seeing this pooja removes all doshas, and everything is accomplished by Bala's grace. Receiving the arghya prasadam at the close of this pooja is a great merit. May we behold this pooja, held on every Pournami evening at our Sri Bala Tripurasundari Temple in Sattamangalam (Maraimalai Nagar), rejoice, and receive her grace.",
        ta: "ஒன்பதாவது ஆவரணம் பேரின்பத்தை நிலைபெறச் செய்யும் ஆவரணம் இது. ஸ்ரீகாமேஸ்வரியாகிய லலிதா, காமேஸ்வரன் வீற்றிருக்கும் இந்த ஆவரணத்தைப் பூஜிப்பதின் மூலம் சகல நன்மைகளும் ஏற்படும்!! இந்த பூஜையை தரிசனம் செய்வதால் சகல தோஷம்நீங்கி, சகலமும் பாலாவின் அருளால் சித்திக்கும். இப்பூஜை நிறைவில் அர்க்கிய பிரசாதம் பெறுவது பெரும் புண்ணியம். இப்பூஜை நமது சட்டமங்கலம் (மறைமலை நகர்) ஸ்ரீ பாலாத்ரிபுரஸூந்தரி ஆலயத்தில் ஒவ்வொரு பெளர்ணமி மாலை நடைபெறும் தரிசித்து ஆனந்தம் அடைவோம், அருள் பெறுவோம்.",
      },
      {
        en: "Salutations to Sri Bala Tripurasundari.",
        ta: "ஸ்ரீ பாலாத்ரிபுரஸூந்தரியை நம:",
      },
    ],
    legacyPath: "/single-post/2018/02/24/ஸ-ர-வ-த-ய-நவ-வர-ண-ப-ஜ",
  },
  {
    slug: "sri-km-subramanian-sugavanam",
    title: {
      en: "Sri K.M. Subramanian (Sugavanam)",
      ta: "ஸ்ரீ கே எம் சுப்ரமணியன் (சுகவனம்)",
    },
    publishedAt: "2018-02-24",
    updatedAt: "2021-01-08",
    readTime: { en: "1 min read", ta: "1 நிமிட வாசிப்பு" },
    excerpt: {
      en: "A resident of Adyar, Chennai, he received Sri Vidya mantra initiation from his own mother, Srimathi Saraswathi Mayuranathan, and learned the methods of the Navavarana Pooja from her as well...",
      ta: "சென்னை அடையாரைச் சேர்ந்த இவர், அவரின் தாயார், ஸ்ரீமதி. சரஸ்வதி மயூரனாதன் அவர்களிடமே ஸ்ரீவித்யா மந்த்ரங்கள் உபதேசம் பெற்று அவரிடமே இந்த நவாவரண பூஜை முறைகளையும் ச...",
    },
    tags: [
      tag("kms", "KMS", "கே.எம்.எஸ்."),
      tag("km-subramanian", "K. M. Subramanian", "கே. எம். சுப்ரமணியன்"),
      tag("sugavanam", "Sugavanam", "சுகவனம்"),
    ],
    image: "/images/newsroom/kms-sugavanam.jpg",
    paragraphs: [
      {
        en: "A resident of Adyar, Chennai, he received Sri Vidya mantra initiation from his own mother, Srimathi Saraswathi Mayuranathan, learned the methods of the Navavarana Pooja from her, and has been performing the Mother's Navavarana Pooja for many years.",
        ta: "சென்னை அடையாரைச் சேர்ந்த இவர், அவரின் தாயார், ஸ்ரீமதி. சரஸ்வதி மயூரனாதன் அவர்களிடமே ஸ்ரீவித்யா மந்த்ரங்கள் உபதேசம் பெற்று அவரிடமே இந்த நவாவரண பூஜை முறைகளையும் செய்யக் கற்றுக்கொண்டு பல ஆண்டுகளாக அம்பிகையின் நவாவரண பூஜையை செய்து வருகிறார்.",
      },
      {
        en: "At our Sri Bala Tripurasundari Temple in Sattamangalam village, Maraimalai Nagar, by the grace of Sri Bala Tripurasundari, he has been performing this Navavarana Pooja on every Pournami and during Navaratri since October 2015.",
        ta: "நமது மறைமலை நகர், சட்ட மங்கலம் கிராமம், ஸ்ரீ பாலா த்ரிபுரசுந்தரி கோவிலில் அக்டோபர் 2015 முதல் பௌர்ணமிதோறும் மற்றும் நவராத்ரியிலும் இந்த நவாவரண பூஜையை ஸ்ரீ பாலா த்ரிபுரசுந்தரியின் அருளினால் செய்து வருகிறார்.",
      },
      {
        en: "Mr. Subramanian and our temple's chief trustee, Mr. Karthikeyan, have been friends since the 1980s. However, for about fifteen years they had lost touch owing to their respective commitments. It was this Sri Bala Tripurasundari who reconnected them in March 2015.",
        ta: "திரு. சுப்ரமணியன் அவர்களும் நமது ஆலய முக்ய நிர்வாகி , திரு. கார்த்திகேயனும் 1988 களிலே நண்பர்கள். ஆனாலும் சுமார் 15 ஆண்டுகள் அவரவர் அலுவல்கள் காரணமாக இடையிலே தொடர்பில்லா நிலையிலிருந்தனர். அவர்களுக்கிடையே மீண்டும் 2015 மார்ச் மாதம் முதல் தொடர்பு ஏற்படுத்தியவள் இந்த ஸ்ரீ பாலா த்ரிபுரசுந்தரி.",
      },
      {
        en: "Those who wish to have this Navavarana Pooja performed at our Sri Bala Tripurasundari Temple in Sattamangalam village, Maraimalai Nagar, may contact Sri K.M. Subramanian at 9710586384.",
        ta: "நமது மறைமலை நகர், சட்ட மங்கலம் கிராமம், ஸ்ரீ பாலா த்ரிபுரசுந்தரி கோவிலில் இந்த நவாவரண பூஜையை செய்ய விருப்பமுள்ளோர் , ஸ்ரீ கே எம் சுப்ரமணியன் அவர்களை 9710586384 என்ற நம்பரில் தொடர்பு கொள்ளலாம்.",
      },
    ],
    legacyPath: "/single-post/2018/02/24/ஸ-ர-க-எம-ச-ப-ரமண-யன-ச-கவனம",
  },
];

export interface TagCount {
  id: string;
  label: Localized;
  count: number;
}

export function getAllTags(): TagCount[] {
  const counts = new Map<string, { label: Localized; count: number }>();
  for (const post of BLOG_POSTS) {
    for (const postTag of post.tags) {
      const existing = counts.get(postTag.id);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(postTag.id, { label: postTag.label, count: 1 });
      }
    }
  }
  return Array.from(counts.entries())
    .map(([id, { label, count }]) => ({ id, label, count }))
    .sort((a, b) => a.label.en.localeCompare(b.label.en));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
