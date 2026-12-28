// Shabd Ghar — word data
// 30 Hindi-English pairs. The first six are "room words" placed spatially
// on the objects they name; the rest rotate through quiz rounds.
// NOTE: prepared by Muse outside Lens Studio; untested inside Lens Studio.
// CLAD should adapt imports/structure to the real SPECS project on the PC.

export interface WordPair {
  id: string;
  hindi: string;          // Devanagari
  transliteration: string;
  english: string;
  example: string;        // one short line, Hinglish-friendly
  roomSpot?: string;      // spatial anchor name for the six room words
}

export const ROOM_WORDS: WordPair[] = [
  { id: "darwaza", hindi: "दरवाज़ा", transliteration: "darwaza", english: "door",    example: "Darwaza kholo — open the door.", roomSpot: "door" },
  { id: "khidki",  hindi: "खिड़की",  transliteration: "khidki",  english: "window",  example: "Khidki se hawa aati hai.",       roomSpot: "window" },
  { id: "kursi",   hindi: "कुर्सी",   transliteration: "kursi",   english: "chair",   example: "Kursi par baitho.",              roomSpot: "chair" },
  { id: "mez",     hindi: "मेज़",     transliteration: "mez",     english: "table",   example: "Mez par kitab hai.",             roomSpot: "table" },
  { id: "kitab",   hindi: "किताब",   transliteration: "kitab",   english: "book",    example: "Ye meri kitab hai.",             roomSpot: "shelf" },
  { id: "rasoi",   hindi: "रसोई",    transliteration: "rasoi",   english: "kitchen", example: "Rasoi mein khana banta hai.",    roomSpot: "kitchen" },
];

export const DAILY_WORDS: WordPair[] = [
  { id: "paani",   hindi: "पानी",    transliteration: "paani",   english: "water",   example: "Paani piyo." },
  { id: "chai",    hindi: "चाय",     transliteration: "chai",    english: "tea",     example: "Chai garam hai." },
  { id: "ghar",    hindi: "घर",      transliteration: "ghar",    english: "home",    example: "Mera ghar paas hai." },
  { id: "dost",    hindi: "दोस्त",   transliteration: "dost",    english: "friend",  example: "Wo mera dost hai." },
  { id: "subah",   hindi: "सुबह",    transliteration: "subah",   english: "morning", example: "Subah jaldi utho." },
  { id: "raat",    hindi: "रात",     transliteration: "raat",    english: "night",   example: "Raat ko so jao." },
  { id: "khana",   hindi: "खाना",    transliteration: "khana",   english: "food",    example: "Khana taiyaar hai." },
  { id: "bazaar",  hindi: "बाज़ार",  transliteration: "bazaar",  english: "market",  example: "Bazaar chalo." },
  { id: "school",  hindi: "स्कूल",   transliteration: "school",  english: "school",  example: "School jaana hai." },
  { id: "kaam",    hindi: "काम",     transliteration: "kaam",    english: "work",    example: "Kaam ho gaya." },
  { id: "samay",   hindi: "समय",     transliteration: "samay",   english: "time",    example: "Samay kam hai." },
  { id: "paisa",   hindi: "पैसा",    transliteration: "paisa",   english: "money",   example: "Paisa bachaao." },
  { id: "bhai",    hindi: "भाई",     transliteration: "bhai",    english: "brother", example: "Bhai ghar par hai." },
  { id: "behen",   hindi: "बहन",     transliteration: "behen",   english: "sister",  example: "Behen padh rahi hai." },
  { id: "maa",     hindi: "माँ",     transliteration: "maa",     english: "mother",  example: "Maa khana banati hai." },
  { id: "pita",    hindi: "पिता",    transliteration: "pita",    english: "father",  example: "Pita kaam par hain." },
  { id: "bachcha", hindi: "बच्चा",   transliteration: "bachcha", english: "child",   example: "Bachcha khel raha hai." },
  { id: "ladka",   hindi: "लड़का",   transliteration: "ladka",   english: "boy",     example: "Ladka daud raha hai." },
  { id: "ladki",   hindi: "लड़की",   transliteration: "ladki",   english: "girl",    example: "Ladki ga rahi hai." },
  { id: "aadmi",   hindi: "आदमी",    transliteration: "aadmi",   english: "man",     example: "Aadmi khada hai." },
  { id: "aurat",   hindi: "औरत",     transliteration: "aurat",   english: "woman",   example: "Aurat baithi hai." },
  { id: "shahar",  hindi: "शहर",     transliteration: "shahar",  english: "city",    example: "Shahar bada hai." },
  { id: "gaon",    hindi: "गाँव",    transliteration: "gaon",    english: "village", example: "Gaon sundar hai." },
  { id: "sadak",   hindi: "सड़क",    transliteration: "sadak",   english: "road",    example: "Sadak lambi hai." },
];

export const ALL_WORDS: WordPair[] = [...ROOM_WORDS, ...DAILY_WORDS];
