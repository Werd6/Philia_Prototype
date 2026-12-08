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
  | "paint-night"
  | "masego-headshot"
  | "diana-headshot"
  | "penjani-headshot"
  | "studio-founders"
  | "studio-group"
  | "studio-duo"
  | "studio-arch";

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
  "masego-headshot": {
    id: "masego-headshot",
    src: "/photos/masego-brown.jpg",
    caption: "Masego Brown",
    alt: "Portrait of Masego Brown, Founder and Executive Director of Philia Inc.",
  },
  "diana-headshot": {
    id: "diana-headshot",
    src: "/photos/diana-mwikisa.jpg",
    caption: "Diana Mwikisa-Kalilangwe",
    alt: "Portrait of Diana Mwikisa-Kalilangwe, co-founder of Philia Inc.",
  },
  "penjani-headshot": {
    id: "penjani-headshot",
    src: "/photos/penjani-blackburn.jpg",
    caption: "Penjani Blackburn",
    alt: "Portrait of Penjani Blackburn, co-founder of Philia Inc.",
  },
  "studio-founders": {
    id: "studio-founders",
    src: "/photos/studio-founders.jpg",
    caption: "Philia founders",
    alt: "Studio portrait of Philia founders standing together",
  },
  "studio-group": {
    id: "studio-group",
    src: "/photos/studio-group.jpg",
    caption: "Philia founders",
    alt: "Studio portrait of Philia founders gathered on a sofa",
  },
  "studio-duo": {
    id: "studio-duo",
    src: "/photos/studio-duo.jpg",
    caption: "Studio portrait",
    alt: "Two Philia founders sitting together in a studio portrait",
  },
  "studio-arch": {
    id: "studio-arch",
    src: "/photos/studio-arch.jpg",
    caption: "Philia founders",
    alt: "Studio portrait of Philia founders in front of a white arch",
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

export const HISTORY_HEADING = "The story of Philia Inc.";
export const HISTORY_TITLE = "One woman's journey, six women's stories, one shared vision.";

export const HISTORY_SECTIONS: { heading?: string; paras: string[] }[] = [
  {
    paras: [
      "Every meaningful vision begins somewhere. For Philia Inc., it began with one woman's personal journey of finding belonging in a new country and the extraordinary impact of women who came alongside her.",
      "Philia was born from the lived experience and vision of its founder, Masego Brown.",
      "After moving from South Africa to the United States, Masego experienced firsthand the challenges of navigating a new country, adapting to an unfamiliar culture, and finding her place in a new community. Like many immigrant women, her journey was filled with moments of uncertainty, adjustment, resilience, and the desire to feel connected and accepted.",
      "But along the way, something beautiful happened.",
      "Women came alongside her. They welcomed her, extended friendship, shared resources, offered encouragement, and created spaces where she felt seen, valued, and supported. Through these meaningful relationships, Masego discovered the transformative power of community and belonging.",
      "What began as a journey of surviving in a new country became a journey of thriving because of the women who walked alongside her.",
      "These friendships profoundly shaped her life. She recognized that belonging was not simply about finding a place to live, but about finding people who make that place feel like home.",
      "Out of gratitude for the community that had embraced her, Masego felt a deep desire to give back and create that same experience for other immigrant and refugee women. She envisioned a community where women from diverse cultures and backgrounds could build authentic friendships, share their stories, exchange resources, support one another, and discover opportunities to grow and thrive.",
      "She gave that vision a name: Philia, inspired by the Greek word for affectionate friendship and the deep bonds of connection between people.",
      "With that name came a clear vision and mission: to cultivate a welcoming community where immigrant and refugee women could experience belonging, build meaningful relationships, and thrive together.",
    ],
  },
  {
    heading: "From a personal vision to a shared commitment",
    paras: [
      "In the months leading up to September 2025, Masego began sharing her vision for Philia with Diana Mwikisa-Kalilangwe and Freda Tau, inviting them to join her in building the community she had envisioned.",
      "In September 2025, Masego brought Diana, Freda, and Megan Norton-Newbanks together at a local café to share more about Philia and explore what it could become.",
      "What began as a conversation about one woman's vision soon became a meaningful exchange of personal stories, experiences, and shared understanding.",
      "Masego reflected on her journey from South Africa, Diana shared her experiences coming from Zambia and Botswana, Freda shared her immigration journey with her family from Botswana, and Megan offered her perspective as an Adult Third Culture Kid who understood the complexities of navigating cultural identity and belonging.",
      "As the women shared their stories, they discovered common threads woven throughout their different journeys: the challenges of adapting to unfamiliar environments, the courage required to begin again, the importance of meaningful relationships, and the universal desire to be seen, accepted, and understood.",
      "Each woman connected with the vision in her own way. They recognized the need for a community like Philia and the difference it could make in the lives of other women navigating similar experiences.",
      "What began as Masego's personal testimony and desire to give back was becoming something greater: a vision embraced by women who believed in its purpose and wanted to help bring it to life.",
    ],
  },
  {
    heading: "Six women, one shared commitment",
    paras: [
      "As Philia began taking shape, two additional women joined the founding team — Ashley Chitanda and Penjani Blackburn — bringing their own experiences, perspectives, skills, and passion for serving the community.",
      "Together, these six women committed to transforming the vision into a living, growing organization.",
      "Each brought something unique to the table: personal experiences, cultural perspectives, professional expertise, relationships, creativity, and a willingness to invest time and energy into building something meaningful.",
      "While Philia's vision originated from Masego's personal journey, its growth has been made possible through the collective dedication of women who believed in that vision and chose to build it together.",
      "What began as one woman's story of overcoming became a shared commitment to helping other women experience the same transformative power of friendship, connection, and belonging.",
      "Today, Philia Inc. continues to grow through the passion, dedication, and collaboration of its founding team, leadership, volunteers, partners, and the women who make up its community.",
      "Our story is a reminder that one person's experience can inspire a vision, and when others come alongside that vision with a shared purpose, something extraordinary can grow.",
      "Philia is more than an organization. It is a community built on the belief that no immigrant or refugee woman should have to navigate life's transitions alone.",
      "Belong. Connect. Thrive.",
    ],
  },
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
  { name: "Masego Brown", role: "Founder and Executive Director", tone: "coral" as Tone, photo: "masego-headshot" as PhotoId },
  { name: "Diana Mwikisa-Kalilangwe", role: "Co-founder", tone: "lavender" as Tone, photo: "diana-headshot" as PhotoId },
  { name: "Megan Norton-Newbanks", role: "Co-founder", tone: "pink" as Tone },
  { name: "Freda Tau", role: "Co-founder / Leadership team", tone: "blush" as Tone },
  { name: "Penjani Blackburn", role: "Co-founder", tone: "plum" as Tone, photo: "penjani-headshot" as PhotoId },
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
    text: "Regular gatherings where women can connect, build friendships, share experiences, and create a sense of belonging in a welcoming community. Brunch and learns, museum tours, dinners, and picnics.",
    photo: "picnic-group" as PhotoId,
  },
  {
    title: "Interest-Based Clubs",
    text: "Our Health and Wellbeing Club is a space to stay active and build relationships: running, walking, pickleball, the 75 Hard challenge, and book club.",
    photo: "abide-5k" as PhotoId,
  },
  {
    title: "Cooking Classes",
    text: "Small groups in the kitchen where women connect, learn, and enjoy time together around a shared meal.",
    photo: "restaurant" as PhotoId,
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
    photo: "philia-dinner" as PhotoId,
  },
  {
    title: "Volunteer",
    text: "We serve alongside Femi's Heart Foundation, Little Stars Foundation, Omaha Welcomes the Stranger, and the Women's Conference.",
    photo: "studio-duo" as PhotoId,
  },
];

export const COMING_PROGRAMS: { title: string; text: string }[] = [];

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
    avatar: "diana-headshot" as PhotoId,
  },
  {
    quote:
      "Being a part of Philia has been such an incredible experience. The sisterhood, friendship, and love I've found within this group of women has been so uplifting and comforting.",
    name: "Penjani Blackburn",
    theme: "Co-founder",
    tone: "pink" as Tone,
    photo: "gathering" as PhotoId,
    avatar: "penjani-headshot" as PhotoId,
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
  { photo: "studio-founders", label: "Philia founders", category: "Community events", shape: "wide" },
  { photo: "studio-group", label: "Philia founders", category: "Community events", shape: "wide" },
  { photo: "gathering", label: "Monthly gathering", category: "Community events", shape: "wide" },
  { photo: "abide-5k", label: "Abide 5k run", category: "Walks", shape: "tall" },
  { photo: "belonging-workshop", label: "Philia Belonging Workshop", category: "Workshops", shape: "wide" },
  { photo: "philia-dinner", label: "Philia Dinner", category: "Dinners", shape: "wide" },
  { photo: "picnic-group", label: "Philia Picnic", category: "Community events", shape: "square" },
  { photo: "studio-duo", label: "Studio portrait", category: "Community events", shape: "tall" },
  { photo: "restaurant", label: "Restaurant gathering", category: "Dinners", shape: "wide" },
  { photo: "picnic", label: "Philia Picnic", category: "Community events", shape: "wide" },
  { photo: "dinner-table", label: "Dinner", category: "Dinners", shape: "tall" },
  { photo: "studio-arch", label: "Philia founders", category: "Community events", shape: "square" },
  { photo: "brunch", label: "Brunch and learn", category: "Workshops", shape: "tall" },
  { photo: "paint-night", label: "Paint night", category: "Workshops", shape: "tall" },
];

export const HOME_STRIP: PhotoId[] = [
  "studio-founders",
  "abide-5k",
  "picnic-group",
  "belonging-workshop",
  "studio-group",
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

export const STUDIES_NOTE =
  "We like how Refugee Women Rising places research beside the work. These are the references that inform Philia’s approach.";

export const STUDIES_MODEL = {
  label: "Refugee Women Rising — Studies that support this work",
  href: "https://www.refugeewomenrising.org/studies-support",
};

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

export const TRANSLATE_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
  { code: "sw", label: "Kiswahili" },
  { code: "so", label: "Soomaali" },
  { code: "pt", label: "Português" },
  { code: "zh-CN", label: "中文" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "ne", label: "नेपाली" },
  { code: "am", label: "አማርኛ" },
  { code: "ny", label: "Chichewa" },
  { code: "tn", label: "Setswana" },
  { code: "sn", label: "chiShona" },
  { code: "af", label: "Afrikaans" },
  { code: "zu", label: "isiZulu" },
] as const;
