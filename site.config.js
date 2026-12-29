/**
 * Darshan & Nishi wedding website content.
 * Update this file when event details or family information change.
 */

const chemburQuery = "V Banquet And Lawn, 55/2 WT Patil Road, Chembur, Mumbai 400088";
const nescoQuery = "Grande Banquet, NESCO Gate 1, Western Express Highway, Goregaon East, Mumbai";
const maps = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const site = {
  siteUrl: "https://roshanb267.github.io/darshan-nishi-wedding/",
  defaultTheme: "marigold",
  themes: [
    { id: "marigold", label: "Marigold" },
    { id: "ruby", label: "Ruby" },
    { id: "emerald", label: "Emerald" },
    { id: "sapphire", label: "Sapphire" },
    { id: "lotus", label: "Lotus" },
  ],
  meta: {
    title: "Darshan & Nishi — Wedding Celebration",
    description:
      "Join Darshan and Nishi with their families in Mumbai on 10 and 11 February 2027 for Haldi, Cocktail & Sangeet, the wedding ceremony and reception.",
  },
  couple: {
    partnerA: "Darshan",
    partnerB: "Nishi",
  },
  hashtag: "#DarshanWedsNishi",
  weddingDateIso: "2027-02-11T11:28:00+05:30",
  displayDate: "10 & 11 February 2027",
  city: "Mumbai, Maharashtra",
  music: {
    src: "music/celebration.wav",
    labelPlay: "Play music",
    labelPause: "Pause music",
  },
  skipLink: "Skip to content",
  hero: {
    kicker: "II Shree Ganeshaya Namah II · Together with our families",
    ctaLabel: "Open the invitation",
    ctaHref: "#invitation",
  },
  invitation: {
    eyebrow: "With the blessings of our families",
    heading: "Two families, one beautiful celebration",
    paragraphs: [
      "With the blessings of Lord Ganesha and our elders, the Bakka and Engendala families warmly invite you to celebrate the wedding of Darshan Mohan Bakka and Nishi.",
      "Darshan is the son of Mr. Mohan Ramarao Bakka and Mrs. Vijaya Lalita Mohan Bakka. Nishi is the daughter of Mr. Narsingrao B. Engendala and Mrs. Renuka Engendala.",
      "We remember with love and gratitude the blessings of Smt. Laxmi B. Engendala, Late Shri Bhumaiya S. Engendala, Late Ms. Sunita, Late Smt. Yadamma and Late Shri Rajnarshima. We are grateful for the love and support of Yash Engendala, Shakshi and Ravidra Engendala, Rashi and Aadi, and all our family and friends.",
      "Join us for two days of rituals, music, laughter and togetherness as we begin this new chapter. Your presence and blessings will make our celebrations complete.",
    ],
    signOff: "With love",
  },
  countdown: {
    heading: "Until the Mangal Phere",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    arrivedHeading: "The wedding day is here",
    arrivedMessage: "The celebrations have begun. We cannot wait to celebrate with you.",
  },
  lineup: {
    eyebrow: "10–11 February 2027 · Mumbai",
    heading: "The wedding celebrations",
    mapsLabel: "Get directions",
  },
  events: [
    {
      id: "haldi",
      title: "Haldi Ceremony",
      date: "Wednesday, 10 February 2027",
      time: "10:00 AM onwards · Followed by lunch",
      venue: "V Banquet and Lawn, Chembur",
      note: "A morning of turmeric, blessings, bright colours and family laughter.",
      accent: "marigold",
      mapsUrl: maps(chemburQuery),
    },
    {
      id: "sangeet",
      title: "Cocktail & Sangeet",
      date: "Wednesday, 10 February 2027",
      time: "6:30 PM onwards · Followed by dinner",
      venue: "V Banquet and Lawn, Chembur",
      note: "An evening of music, performances, celebration and dancing.",
      accent: "ruby",
      mapsUrl: maps(chemburQuery),
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      date: "Thursday, 11 February 2027",
      time: "Mangal Phere · 11:28 AM · Followed by lunch",
      venue: "Grande Banquet, NESCO Gate 1, Goregaon East",
      note: "Join us for the sacred wedding rituals and the beginning of a new journey together.",
      accent: "sapphire",
      mapsUrl: maps(nescoQuery),
    },
    {
      id: "reception",
      title: "Wedding Reception",
      date: "Thursday, 11 February 2027",
      time: "7:00 PM onwards · Followed by dinner",
      venue: "Grande Banquet, NESCO Gate 1, Goregaon East",
      note: "Celebrate the newlyweds with an evening of good wishes, dinner and togetherness.",
      accent: "lotus",
      mapsUrl: maps(nescoQuery),
    },
  ],
  venue: {
    eyebrow: "Find your way",
    heading: "Wedding & reception venue",
    name: "Grande Banquet",
    addressLines: [
      "NESCO Gate 1, Western Express Highway",
      "Goregaon East, Mumbai, Maharashtra",
      "India",
    ],
    directions:
      "The wedding ceremony and reception on 11 February will be held here. The Haldi and Cocktail & Sangeet celebrations on 10 February will take place at V Banquet and Lawn, 55/2 WT Patil Road, opposite Mahanagar Gas Pump, near Amar Cinema, Chembur, Mumbai 400088. Please check the event timeline for the correct venue for each celebration.",
    mapsCta: "Open in Google Maps",
    mapsUrl: maps(nescoQuery),
    loadMapLabel: "Load the map",
    mapTitle: "Map of Grande Banquet, NESCO Gate 1, Goregaon East, Mumbai",
    embedUrl:
      "https://maps.google.com/maps?q=Grande%20Banquet%20NESCO%20Gate%201%20Goregaon%20East%20Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed",
    facadeCaption: "Tap to load Google Maps directions to the wedding and reception venue.",
  },
  gallery: {
    eyebrow: "The celebrations ahead",
    heading: "Moments to come",
    lightboxLabel: "Wedding illustration viewer",
    closeLabel: "Close",
    prevLabel: "Previous illustration",
    nextLabel: "Next illustration",
    photos: [
      { src: "photos/01.svg", alt: "Decorative marigold wedding illustration placeholder; replace with a couple photograph", width: 800, height: 600 },
      { src: "photos/02.svg", alt: "Decorative ruby wedding illustration placeholder; replace with a couple photograph", width: 800, height: 600 },
      { src: "photos/03.svg", alt: "Decorative emerald wedding illustration placeholder; replace with a couple photograph", width: 800, height: 600 },
      { src: "photos/04.svg", alt: "Decorative sapphire wedding illustration placeholder; replace with a couple photograph", width: 800, height: 600 },
      { src: "photos/05.svg", alt: "Decorative lotus wedding illustration placeholder; replace with a couple photograph", width: 800, height: 600 },
      { src: "photos/06.svg", alt: "Decorative wedding illustration placeholder; replace with a family photograph", width: 800, height: 600 },
      { src: "photos/07.svg", alt: "Decorative wedding illustration placeholder; replace with a ceremony photograph", width: 800, height: 600 },
      { src: "photos/08.svg", alt: "Decorative wedding illustration placeholder; replace with a celebration photograph", width: 800, height: 600 },
    ],
  },
  footer: {
    closing: "Your presence and blessings mean the world to us. We look forward to celebrating together.",
    crafted: "With love, the Bakka & Engendala families.",
  },
};

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "invitation", label: "Invite" },
  { id: "countdown", label: "Countdown" },
  { id: "lineup", label: "Events" },
  { id: "venue", label: "Venue" },
  { id: "gallery", label: "Gallery" },
];

export default site;
