export type Scene =
  | "gathering"
  | "walk"
  | "celebration"
  | "workshop"
  | "portrait"
  | "community"
  | "story";

export type Tone = "coral" | "lavender" | "pink" | "blush" | "plum";

export type PhotoId =
  | "gathering"
  | "abide-5k"
  | "belonging-workshop"
  | "philia-dinner"
  | "picnic-group"
  | "restaurant"
  | "picnic"
  | "dinner-table"
  | "brunch"
  | "paint-night";

export type PhotoAsset = {
  id: PhotoId;
  src: string;
  caption: string;
  alt: string;
};

export const PHOTOS: Record<PhotoId, PhotoAsset> = {
  gathering: {
    id: "gathering",
    src: "/photos/gathering.jpg",
    caption: "Monthly gathering",
    alt: "Women gathered indoors at a Philia monthly gathering",
  },
  "abide-5k": {
    id: "abide-5k",
    src: "/photos/abide-5k.jpg",
    caption: "Abide 5k run",
    alt: "A woman running the Abide 5k in a Better Together shirt",
  },
  "belonging-workshop": {
    id: "belonging-workshop",
    src: "/photos/belonging-workshop.jpg",
    caption: "Philia Belonging Workshop",
    alt: "Women seated at tables during a Philia Belonging Workshop",
  },
  "philia-dinner": {
    id: "philia-dinner",
    src: "/photos/philia-dinner.jpg",
    caption: "Philia Dinner",
    alt: "Women sharing a candlelit Philia dinner at home",
  },
  "picnic-group": {
    id: "picnic-group",
    src: "/photos/picnic-group.jpg",
    caption: "Philia Picnic",
    alt: "Philia picnic group under a balloon arch that spells PHILIA",
  },
  restaurant: {
    id: "restaurant",
    src: "/photos/restaurant.jpg",
    caption: "Restaurant gathering",
    alt: "Women gathered together at a restaurant",
  },
  picnic: {
    id: "picnic",
    src: "/photos/picnic.jpg",
    caption: "Philia Picnic",
    alt: "Women sitting on picnic blankets at a Philia picnic",
  },
  "dinner-table": {
    id: "dinner-table",
    src: "/photos/dinner-table.jpg",
    caption: "Dinner",
    alt: "A long dinner table of women sharing a meal together",
  },
  brunch: {
    id: "brunch",
    src: "/photos/brunch.jpg",
    caption: "Brunch and learn",
    alt: "Women gathered around a long indoor table at a brunch and learn",
  },
  "paint-night": {
    id: "paint-night",
    src: "/photos/paint-night.jpg",
    caption: "Paint night",
    alt: "Hands painting a canvas that reads Philia at a paint night",
  },
};

export const EMAIL = "hello@philiainc.org";
export const EIN = "61-2380552";
export const HERO_LINE = "No immigrant or refugee woman has to walk alone.";
export const HERO_SUB =
  "A community where women find meaningful connections, build lasting friendships, and discover the strength that comes from belonging.";
export const FOOTER_LINE = "A community for immigrant and refugee women in Omaha.";
export const INSTAGRAM = "https://www.instagram.com/philia.inc/";
export const FACEBOOK = "https://www.facebook.com/share/1EMJDbYeqi/?mibextid=wwXIfr";
export const LINKEDIN = "https://www.linkedin.com/company/philia-inc/";
export const TIKTOK = "https://www.tiktok.com/@philia.inc";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/team", label: "Team" },
];

export const WELCOME =
  "Welcome to Philia! We are a community rooted in the belief that every woman deserves to feel seen, valued, supported, and connected. Through intentional friendships, shared experiences, mentorship, and opportunities for growth, we build lasting relationships, embrace new beginnings, and thrive together.";

export const WHO =
  "Philia is a community-driven nonprofit organization bringing women together through friendship, connection, cultural exchange, and empowerment.";

export const WHY =
  "We believe no woman should have to navigate life's transitions, challenges, or new beginnings alone. Everyone deserves a place to belong and people who make the journey a little easier.";

export const WHAT =
  "We create opportunities for women to connect through meaningful friendships, mentorship, cultural exchange, shared experiences, and personal development. Through gatherings, workshops, and supportive community spaces, we help women build confidence, discover opportunities, and thrive together.";

export const ABOUT_INTRO =
  "Philia is a welcoming community where women build meaningful friendships, find support, and experience a sense of belonging. Through shared experiences, mentorship, and opportunities for growth, we empower women to connect and thrive together.";

export const ABOUT_BELONGING = [
  "Moving to a new country often means leaving behind more than a familiar place. For many immigrant and refugee women, it also means leaving behind family, friendships, support systems, and a sense of belonging.",
  "While many wonderful organizations provide essential services and resources to immigrant and refugee communities, Philia was founded on a simple belief: every woman deserves to be seen, valued, connected, and supported — no matter where she comes from or where life takes her.",
  "The World Health Organization and numerous migration studies identify social connectedness as one of the strongest predictors of immigrant well-being and successful integration.",
  "Philia bridges the gap between accessing resources and experiencing genuine human connection. We intentionally create spaces where immigrant and refugee women can build authentic friendships, cultivate sisterhood, share experiences, and grow together.",
  "Because belonging is more than a feeling. It is the foundation for connection, confidence, and thriving.",
];

export const HISTORY_PARAS = [
  "Sometimes, the beginnings of something extraordinary happen in the simplest of places. For Philia Inc., it began with three women, a local cafe, and a conversation about what it means to find belonging in a new country.",
  "In September 2025, Masego Brown, Diana Mwikisa-Kalilangwe, and Megan Norton-Newbanks met at a local cafe, each carrying her own story of transition, change, and finding her place in a new cultural landscape. Masego shared her experience of moving from South Africa to the United States. Diana reflected on her journey from Zambia, while Megan shared her perspective as an Adult Third Culture Kid and someone who understood the experience of being a hidden immigrant in her own country.",
  "As the conversation unfolded, so much more emerged than stories of moving from one country to another. They talked about the challenges, celebrations, unexpected griefs, questions, and discoveries that accompany moving to a new country. They recognized the shared experiences that often go unseen: the courage it takes to begin again, the complexity of navigating unfamiliar environments, and the longing to find people who understand.",
  "It was during this conversation that Masego shared a vision: to create a community where immigrant women could come together, share their stories, exchange resources, and build meaningful, lasting relationships. A community that would walk alongside women arriving in a new country, as well as those preparing to transition out of a state or country. A place where no woman would have to navigate the journey alone.",
  "That vision struck a chord. As Masego shared her idea with other immigrant women, she discovered that the desire for community, connection, and belonging was something they shared. Each woman had her own immigrant story. Each understood, in her own way, the experience of navigating a new culture, building relationships, finding resources, and seeking a sense of home.",
  "Six women, six immigrant stories, and one shared vision. What began as a conversation between three women grew into a collective commitment among six co-founders. We brought our individual experiences, perspectives, talents, skills, time, and networks to the table, committing ourselves to a shared mission of creating a community where women could find connection, support, and belonging.",
  "Philia was not built on one person's story or one person's vision alone. It was built on the collective experiences of six women who understood the importance of community because they had experienced the need for it themselves. Our different journeys became common ground, and our shared desire to make a difference became the foundation of Philia Inc.",
];

export const VISION =
  "We want every immigrant and refugee woman to experience belonging and connection so that they can thrive.";

export const NAME_MEANING =
  "Philia is a Greek word that represents friendship, affection, and mutual care. It reflects the heart of our community: genuine friendships, meaningful connections, and women showing up for one another. It is more than a name; it represents the kind of community we want to build.";

export const MISSION =
  "Philia exists to foster authentic community and belonging among immigrant and refugee women through shared experiences, mentorship, and meaningful connection.";

export const VALUES = [
  {
    icon: "heart",
    title: "Relational",
    text: "We build meaningful relationships where women feel seen, valued, supported, and connected.",
  },
  {
    icon: "globe",
    title: "Culturally Responsive",
    text: "We honor and embrace the diverse cultures, backgrounds, and lived experiences of every woman.",
  },
  {
    icon: "door",
    title: "Accessible and Consistent",
    text: "We create welcoming opportunities and support that are accessible, dependable, and consistently available to women.",
  },
  {
    icon: "check",
    title: "Accountable",
    text: "We build trust by taking responsibility for our commitments, actions, and impact.",
  },
] as const;

export const TEAM_INTRO = "These are the founders of Philia.";

export const TEAM = [
  { name: "Masego Brown", role: "Founder and Executive Director", tone: "coral" as Tone },
  { name: "Diana Mwikisa-Kalilangwe", role: "Co-founder", tone: "lavender" as Tone },
  { name: "Megan Norton-Newbanks", role: "Co-founder", tone: "pink" as Tone },
  { name: "Freda Tau", role: "Co-founder / Leadership team", tone: "blush" as Tone },
  { name: "Penjani Blackburn", role: "Co-founder", tone: "plum" as Tone },
  { name: "Ashley Chitanda", role: "Co-founder", tone: "coral" as Tone },
];

export const BOARD = Array.from({ length: 9 }, (_, i) => ({
  name: "To be announced",
  role: `Board seat ${i + 1}`,
  tone: (["coral", "lavender", "pink", "blush", "plum"] as Tone[])[i % 5],
}));

export const PROGRAMS_INTRO =
  "Philia creates welcoming opportunities for women to connect, build meaningful relationships, share experiences, and grow together. Our programs are designed to foster belonging, celebrate diverse cultures, and provide support and opportunities for personal and community growth.";

export const PROGRAMS = [
  {
    title: "Monthly Gatherings",
    text: "Regular gatherings where women can connect, build friendships, share experiences, and create a sense of belonging. Brunch and learns, museum tours, dinners, and picnics.",
    photo: "picnic-group" as PhotoId,
  },
  {
    title: "Interest-Based Clubs",
    text: "Small groups around shared passions. Our health and wellbeing club includes running, pickleball, and 75 Hard, with cooking classes for women who want to learn and connect in the kitchen.",
    photo: "abide-5k" as PhotoId,
  },
  {
    title: "Story-Centered Engagement",
    text: "We create spaces where women can share their stories, experiences, and perspectives, helping build understanding, connection, and belonging.",
    photo: "brunch" as PhotoId,
  },
  {
    title: "Workshops",
    text: "Interactive opportunities focused on personal, professional, cultural, health, and community development — including belonging, health and wellbeing, and building confidence.",
    photo: "belonging-workshop" as PhotoId,
  },
  {
    title: "Mentorship",
    text: "Meaningful connections that provide encouragement, guidance, support, and opportunities for women to learn and grow together.",
    photo: "restaurant" as PhotoId,
  },
  {
    title: "Volunteer",
    text: "We serve alongside Femi's Heart Foundation, Little Stars Foundation, Omaha Welcomes the Stranger, and the Women's Conference.",
    photo: "gathering" as PhotoId,
  },
];

export const COMING_PROGRAMS = [
  {
    title: "Walking and Running Club",
    text: "A dedicated walking and running club so women can move, talk, and train together throughout the year.",
  },
  {
    title: "Book Club",
    text: "A book club for women who want to read, discuss, and keep showing up for one another.",
  },
];

export type PhiliaEvent = {
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  place: string;
  scene: Scene;
  tone: Tone;
  photo?: PhotoId;
};

export const UPCOMING_EVENTS: PhiliaEvent[] = [];
export const MORE_EVENTS: PhiliaEvent[] = [];
export const EVENTS_NOTE =
  "Dates for our next gatherings, workshops, and clubs will be posted here and on Instagram at @philia.inc.";

export const IMPACT_INTRO =
  "Belonging is more than a feeling. It is the foundation for connection, confidence, and thriving.";

export const STATS = [
  { value: "20", label: "Countries represented around our table" },
  { value: "21", label: "Gatherings hosted since October 2025" },
  { value: "—", label: "Women who have attended" },
];

export const QUOTES = [
  {
    quote:
      "Philia didn't just give me community — it gave me consistent support, deep connection, and a place where I felt truly seen and not alone.",
    name: "Freda Tau",
    theme: "Philia member / Leadership team",
    tone: "coral" as Tone,
    photo: "philia-dinner" as PhotoId,
  },
  {
    quote:
      "Through Philia, I found a renewed sense of purpose, belonging, and meaningful friendships in a supportive, loving community.",
    name: "Diana Mwikisa-Kalilangwe",
    theme: "Co-founder",
    tone: "lavender" as Tone,
    photo: "picnic-group" as PhotoId,
  },
  {
    quote:
      "Being a part of Philia has been such an incredible experience. The sisterhood, friendship, and love I've found within this group of women has been so uplifting and comforting.",
    name: "Penjani Blackburn",
    theme: "Co-founder",
    tone: "pink" as Tone,
    photo: "gathering" as PhotoId,
  },
];

export const STORIES = QUOTES;
export const HOME_QUOTE = QUOTES[0];

export const CTA_CLOSE =
  "Every woman deserves a place to belong, connections that inspire, and opportunities to thrive. Join us in creating a community where women uplift one another and no one has to walk alone.";

export type GalleryCategory = "Dinners" | "Workshops" | "Walks" | "Community events";

export const GALLERY: {
  photo: PhotoId;
  label: string;
  category: GalleryCategory;
  shape: "wide" | "tall" | "square";
}[] = [
  { photo: "gathering", label: "Monthly gathering", category: "Community events", shape: "wide" },
  { photo: "abide-5k", label: "Abide 5k run", category: "Walks", shape: "tall" },
  { photo: "belonging-workshop", label: "Philia Belonging Workshop", category: "Workshops", shape: "wide" },
  { photo: "philia-dinner", label: "Philia Dinner", category: "Dinners", shape: "wide" },
  { photo: "picnic-group", label: "Philia Picnic", category: "Community events", shape: "square" },
  { photo: "restaurant", label: "Restaurant gathering", category: "Dinners", shape: "wide" },
  { photo: "picnic", label: "Philia Picnic", category: "Community events", shape: "wide" },
  { photo: "dinner-table", label: "Dinner", category: "Dinners", shape: "tall" },
  { photo: "brunch", label: "Brunch and learn", category: "Workshops", shape: "tall" },
  { photo: "paint-night", label: "Paint night", category: "Workshops", shape: "tall" },
];

export const HOME_STRIP: PhotoId[] = [
  "dinner-table",
  "abide-5k",
  "picnic-group",
  "belonging-workshop",
  "paint-night",
];

export const PARTNERS = [
  "Echo Collective",
  "Release Inc.",
  "Femi's Heart Foundation",
  "Little Stars Foundation",
  "Omaha Welcomes the Stranger",
  "Heartland Kids Against Hunger",
];

export const GET_INVOLVED_INTRO =
  "There are many ways to be part of the Philia community. Whether you join us at an event, volunteer your time, partner with us, or make a financial contribution, your involvement helps create spaces where immigrant and refugee women feel seen, supported, connected, and empowered.";

export const PATHS = [
  {
    id: "attend",
    icon: "calendar",
    title: "Attend",
    text: "Join us at our gatherings, workshops, wellness activities, and community events. Come as you are, meet new people, share experiences, and build meaningful connections.",
    cta: "See upcoming events",
    featured: true,
  },
  {
    id: "volunteer",
    icon: "hands",
    title: "Volunteer",
    text: "Share your time, skills, and gifts with Philia. Volunteers help us create welcoming experiences, support programs, and strengthen our community.",
    cta: "Offer your time",
    featured: false,
  },
  {
    id: "partner",
    icon: "link",
    title: "Partner",
    text: "We welcome organizations, businesses, and community groups that share our commitment to connection, belonging, and empowering women. Together, we can create greater opportunities and impact.",
    cta: "Start a conversation",
    featured: false,
  },
  {
    id: "give",
    icon: "gift",
    title: "Give",
    text: "Your financial support helps Philia continue creating programs, gatherings, and opportunities that connect women and help them thrive. Online giving is coming soon — until then, reach us at hello@philiainc.org.",
    cta: "Get in touch",
    featured: false,
  },
];

export const CONTACT_INTRO =
  "We'd love to hear from you! Whether you're interested in learning more about Philia, getting involved, exploring partnership opportunities, or simply connecting with our community, we welcome you to reach out.";

export const CONTACT_TOPICS = [
  "Learning more about Philia",
  "Attending an event or program",
  "Volunteering or getting involved",
  "Partnership opportunities",
  "Sponsorship or donations",
  "Media or speaking inquiries",
  "Other",
];

export const STUDIES = [
  {
    title: "Immigrant and Refugee Social Networks and Health Outcomes",
    detail: "Hynie, M. (2011). Canadian Journal of Nursing Research.",
  },
  {
    title: "The Social Networks of Immigrant Women",
    detail: "Statistics Canada. (2024).",
  },
  {
    title: "Social Determinants of Immigrant Women's Mental Health",
    detail: "Centre for Addiction and Mental Health (CAMH). (2021).",
  },
  {
    title: "Sense of Belonging: Literature Review",
    detail: "Government of Canada. (2017).",
  },
  {
    title: "Immigrants Who Actively Participate in Community Activities Report Higher Levels of Belonging",
    detail: "Community Psychology.",
  },
  {
    title: "Mental Health Report",
    detail: "Migrant Women's Network. (2021).",
  },
];

export const COUNTRIES: { name: string; lat: number; lon: number }[] = [
  { name: "Botswana", lat: -22.3, lon: 24.7 },
  { name: "Burkina Faso", lat: 12.2, lon: -1.6 },
  { name: "El Salvador", lat: 13.8, lon: -88.9 },
  { name: "Kenya", lat: 0.2, lon: 37.9 },
  { name: "Liberia", lat: 6.4, lon: -9.4 },
  { name: "Malawi", lat: -13.3, lon: 34.3 },
  { name: "Mexico", lat: 23.6, lon: -102.5 },
  { name: "Namibia", lat: -22.6, lon: 17.1 },
  { name: "Panama", lat: 8.5, lon: -80.8 },
  { name: "Poland", lat: 51.9, lon: 19.1 },
  { name: "South Africa", lat: -30.6, lon: 22.9 },
  { name: "Zambia", lat: -13.1, lon: 27.8 },
  { name: "Zimbabwe", lat: -19.0, lon: 29.2 },
];

export const V2_COUNTRIES: { name: string; lat: number; lon: number }[] = [
  ...COUNTRIES,
  { name: "Austria", lat: 47.5, lon: 14.6 },
  { name: "Germany", lat: 51.2, lon: 10.4 },
  { name: "Greece", lat: 39.1, lon: 21.8 },
  { name: "Hungary", lat: 47.2, lon: 19.5 },
  { name: "Israel", lat: 31.0, lon: 34.9 },
  { name: "Japan", lat: 36.2, lon: 138.3 },
  { name: "South Korea", lat: 36.5, lon: 127.9 },
].sort((a, b) => a.name.localeCompare(b.name));

export const ORIGIN = { name: "Omaha", lat: 41.26, lon: -95.93 };
