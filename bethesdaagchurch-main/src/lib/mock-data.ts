// ============================================================
// BETHESDA AG CHURCH — CENTRALIZED MOCK DATA
// All data structures designed for future Supabase integration
// ============================================================

// ── Images (Unsplash - replaceable with real assets) ──────────
export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1920&q=80',
  worship1: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
  worship2: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200&q=80',
  church: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=1200&q=80',
  prayer: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?w=1200&q=80',
  community: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80',
  youth: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=80',
  kids: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&q=80',
  bible: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1200&q=80',
  outreach: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&q=80',
  baptism: 'https://images.unsplash.com/photo-1585241936939-be4099591252?w=1200&q=80',
  concert: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80',
  gathering: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&q=80',
  nature: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
  cross: 'https://images.unsplash.com/photo-1445112098124-3e76dd67983c?w=1200&q=80',
  hands: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80',
  sunset: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=80',
  family: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&q=80',
  missions: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=80',
  women: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80',
  men: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
  logo: '/assets/images/bethesdaag-1785900886399.png',
  logoFull: '/assets/images/app_logo.png',
  placeholder: '/assets/images/no_image.png',
};

// ── Service Times ─────────────────────────────────────────────
export const SERVICE_TIMES = [
  { day: 'Sunday', time: '7:30 AM', name: 'Kannada / Tamil Service', language: 'Kannada / Tamil' },
  {
    day: 'Sunday',
    time: '9:30 AM',
    name: 'Malayalam / Kannada Service',
    language: 'Malayalam / Kannada',
  },
  {
    day: 'Sunday',
    time: '11:30 AM',
    name: 'English / Telugu Service',
    language: 'English / Telugu',
  },
  { day: 'Sunday', time: '6:30 PM', name: 'Kannada / Hindi Service', language: 'Kannada / Hindi' },
];

// ── Church Info ───────────────────────────────────────────────
export const CHURCH_INFO = {
  name: 'Bethesda AG Church',
  tagline: 'A place to belong. A place to grow. A place to encounter God.',
  address: '36-B, 42nd Cross, 8th Main Rd, 4th Block, Rajajinagar, Bengaluru, Karnataka 560010',
  phone: '+91 98450 09824',
  email: 'contact@bethesdaag.org',
  whatsapp: '919743316337',
  officeHours: 'Mon – Fri: 9:00 AM – 5:00 PM',
  mapUrl: 'https://maps.google.com/?q=Bethesda+AG+Church+Rajajinagar+Bangalore',
  youtubeUrl: 'https://www.youtube.com/@Bethesda_AG',
  youtubeChannelId: '@Bethesda_AG',
  youtubeLiveEmbedUrl: 'https://www.youtube.com/embed/live_stream?channel=@Bethesda_AG',
  social: {
    facebook: 'https://facebook.com/bethesdaagchurch',
    instagram: 'https://instagram.com/bethesdaagchurch',
    youtube: 'https://www.youtube.com/@Bethesda_AG',
    twitter: 'https://twitter.com/bethesdaag',
  },
};

// ── Leaders ───────────────────────────────────────────────────
export const LEADERS = [
  {
    id: 'rev-binu-j-mathew',
    name: 'Rev Binu J Mathew',
    role: 'Senior Pastor & Youth Director',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    id: 'pas-daniel-subbaramu',
    name: 'Pas Daniel Subbaramu',
    role: 'Associate Pastor',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    id: 'rev-binu-g-wilson',
    name: 'Rev Binu G Wilson',
    role: 'Associate Pastor',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
  },
  {
    id: 'pas-sham-kumar',
    name: 'Pas Sham Kumar',
    role: 'Associate Pastor & Hospitality Ministry',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
  {
    id: 'pas-akash-d-roy',
    name: 'Pas Akash D Roy',
    role: 'Associate Pastor & Media Ministry',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  },
  {
    id: 'bro-dainel-m-k',
    name: 'Bro Dainel M K',
    role: 'Church Elder',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
  },
  {
    id: 'bro-jobin-george',
    name: 'Bro Jobin George',
    role: 'Worship Director',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  },
  {
    id: 'sis-lisi-samson',
    name: 'Sis Lisi Samson',
    role: 'Children Ministry Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    id: 'sis-esther',
    name: 'Sis Esther',
    role: 'Greeters Ministry Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    id: 'bro-anniyappan',
    name: 'Bro Anniyappan',
    role: 'Translation Ministry & Care Cell Director',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&q=80',
  },
  {
    id: 'bro-raju-sis-shilpa',
    name: 'Bro Raju & Sis Shilpa',
    role: 'Evangelism Ministry Director',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80',
  },
  {
    id: 'sis-shantha',
    name: 'Sis Shantha',
    role: 'Maintenance Ministry Director',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
  },
];

// ── Sermons ───────────────────────────────────────────────────
export const SERMONS = [
  {
    id: 'in-the-masters-hands',
    slug: 'in-the-masters-hands',
    title: "In The Master's Hands | Matthew 14: 15 - 21",
    speaker: 'Rev Binu J Mathew',
    date: '2026-11-22',
    duration: '52 min',
    series: 'Sunday Celebration',
    category: 'Faith',
    bibleRef: 'Matthew 14:15-21',
    image: 'https://i.ytimg.com/vi/peJIC5cBvTA/hqdefault.jpg',
    description:
      'What you have in your hands may feel small, but when placed into the hands of Jesus, it multiplies. Rev Binu J Mathew delivers an inspiring message on surrender, faith, and the miraculous provision of God.',
    transcript:
      'When the disciples looked at the five loaves and two fish, they saw insufficiency. But when Jesus took them into His hands and gave thanks, everything shifted...',
    notes:
      '1. Acknowledge what you have\n2. Place it into the Master\'s hands\n3. Give thanks before the breakthrough\n4. Watch God multiply what is surrendered',
    videoUrl: 'https://www.youtube.com/watch?v=peJIC5cBvTA',
    youtubeId: 'peJIC5cBvTA',
    audioUrl: '#',
  },
  {
    id: 'word-of-god-3rd-service',
    slug: 'word-of-god-3rd-service',
    title: 'Word Of God | 3rd Service Celebration',
    speaker: 'Rev Binu J Mathew',
    date: '2026-11-22',
    duration: '48 min',
    series: 'Sunday Word',
    category: 'Word',
    bibleRef: 'Hebrews 4:12',
    image: 'https://i.ytimg.com/vi/wc8_F87P8Fo/hqdefault.jpg',
    description:
      'Join Rev Binu J Mathew for a powerful Spirit-led exposition of God\'s Word, empowering your spirit and grounding your week in divine truth and peace.',
    transcript:
      'God\'s Word is living, active, and sharper than any two-edged sword. As we receive His truth today, expect transformation in every area of your life...',
    notes:
      '1. The power of hearing God\'s voice\n2. Aligning our thoughts with scripture\n3. Living out the Word in daily situations',
    videoUrl: 'https://www.youtube.com/watch?v=wc8_F87P8Fo',
    youtubeId: 'wc8_F87P8Fo',
    audioUrl: '#',
  },
  {
    id: 'communion-sunday-rev-binu',
    slug: 'communion-sunday-rev-binu',
    title: 'Communion Sunday | Remember His Sacrifice',
    speaker: 'Rev Binu J Mathew',
    date: '2026-11-15',
    duration: '45 min',
    series: 'Communion Service',
    category: 'Worship',
    bibleRef: '1 Corinthians 11:23-26',
    image: 'https://i.ytimg.com/vi/KkNvQhcGNfA/hqdefault.jpg',
    description:
      'A deeply moving message on the covenant of Communion, honoring the sacrifice of Jesus Christ and partaking in His healing, redemption, and grace.',
    transcript:
      'As often as you eat this bread and drink this cup, you proclaim the Lord\'s death until He comes. Communion is not a ritual; it is an encounter with the living Christ...',
    notes:
      '1. Remembering the price paid\n2. Examining our hearts in love\n3. Partaking of His healing and covenant promises',
    videoUrl: 'https://www.youtube.com/watch?v=KkNvQhcGNfA',
    youtubeId: 'KkNvQhcGNfA',
    audioUrl: '#',
  },
  {
    id: 'the-lost-sheep-why-it-went-astray',
    slug: 'the-lost-sheep-why-it-went-astray',
    title: 'The Lost Sheep: Why Did It Go Astray? | Luke 15:1-9',
    speaker: 'Bro John Vincent',
    date: '2026-11-15',
    duration: '38 min',
    series: 'The Heart of the Shepherd',
    category: 'Evangelism',
    bibleRef: 'Luke 15:1-9',
    image: 'https://i.ytimg.com/vi/QXbCk6JCLt4/hqdefault.jpg',
    description:
      'Bro John Vincent explores the parables of the lost sheep and lost coin, unveiling the relentless, pursuing love of our Heavenly Father for the wandering soul.',
    transcript:
      'The shepherd does not wait for the sheep to find its way back. He leaves the ninety-nine and goes into the wilderness to seek and to save that which was lost...',
    notes:
      '1. How the drift begins unnoticed\n2. The heart of the Good Shepherd\n3. The joy in heaven over one soul returning',
    videoUrl: 'https://www.youtube.com/watch?v=QXbCk6JCLt4',
    youtubeId: 'QXbCk6JCLt4',
    audioUrl: '#',
  },
  {
    id: 'grace-upon-grace',
    slug: 'grace-upon-grace',
    title: 'Grace Upon Grace',
    speaker: 'Pastor Samuel Thomas',
    date: '2026-07-13',
    duration: '40 min',
    series: 'Foundations of Faith',
    category: 'Grace',
    bibleRef: 'John 1:16',
    image: IMAGES.sunset,
    description:
      "God's grace is not a one-time event but an overflowing river. Dive into the depths of God's unmerited favor.",
    transcript:
      "Grace. It's a word we use so often in church, but do we truly understand its magnitude?...",
    notes:
      '1. Grace is undeserved favor\n2. Grace empowers us to live differently\n3. Grace is always available',
    videoUrl: '#',
    audioUrl: '#',
  },
  {
    id: 'building-community',
    slug: 'building-community',
    title: 'Building Community',
    speaker: 'Pastor Grace Thomas',
    date: '2026-07-06',
    duration: '36 min',
    series: 'Life Together',
    category: 'Community',
    bibleRef: 'Acts 2:42-47',
    image: IMAGES.community,
    description:
      'The early church modeled what authentic community looks like. Learn how we can build deeper connections in our modern world.',
    transcript:
      "Community. It's not just a buzzword — it's God's design for how we are meant to live...",
    notes:
      '1. Community requires intentionality\n2. Vulnerability breeds connection\n3. Serving together strengthens bonds',
    videoUrl: '#',
    audioUrl: '#',
  },
  {
    id: 'purpose-and-calling',
    slug: 'purpose-and-calling',
    title: 'Purpose and Calling',
    speaker: 'Pastor David Joseph',
    date: '2026-06-29',
    duration: '44 min',
    series: 'Who You Are',
    category: 'Purpose',
    bibleRef: 'Jeremiah 29:11',
    image: IMAGES.nature,
    description:
      'God has a specific purpose for your life. Discover how to hear His voice and walk in your divine calling.',
    transcript: 'Every single one of you in this room was created with purpose...',
    notes:
      "1. God's plans are for your good\n2. Calling is discovered, not invented\n3. Faithfulness in small things leads to greater purpose",
    videoUrl: '#',
    audioUrl: '#',
  },
];

export const SERMON_SERIES = [
  'Foundations of Faith',
  'Prayer Life',
  'Who You Are',
  'Life Together',
];
export const SERMON_SPEAKERS = [
  'Pastor Samuel Thomas',
  'Pastor Grace Thomas',
  'Pastor David Joseph',
];
export const SERMON_TOPICS = ['Faith', 'Prayer', 'Identity', 'Grace', 'Community', 'Purpose'];

// ── Events ────────────────────────────────────────────────────
export interface EventItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  endDate?: string;
  displayDate?: string;
  isOngoing?: boolean;
  time: string;
  location: string;
  category?: string;
  image: string;
  featured?: boolean;
  description: string;
  speakers?: string[];
  schedule?: { day: string; items: string[] }[];
}

export function getLocalTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDateLocal(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatEventDateLabel(
  event: Pick<EventItem, 'date' | 'endDate' | 'displayDate'>,
  monthFormat: 'short' | 'long' = 'short'
): string {
  if (event.displayDate) return event.displayDate;
  const fmt = (s: string) =>
    parseIsoDateLocal(s).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: monthFormat,
      year: 'numeric',
    });
  return event.endDate ? `${fmt(event.date)} – ${fmt(event.endDate)}` : fmt(event.date);
}

export function getPartitionedEvents(todayIso: string = getLocalTodayIso()): {
  upcoming: EventItem[];
  past: EventItem[];
} {
  const upcoming: EventItem[] = [];
  const past: EventItem[] = [];

  for (const event of EVENTS) {
    const activeUntil = event.endDate || event.date;
    if (activeUntil >= todayIso) {
      upcoming.push(event);
    } else {
      past.push(event);
    }
  }

  // Upcoming events: soonest/current first (ascending by date)
  upcoming.sort((a, b) => a.date.localeCompare(b.date));
  // Past events: most recently ended first (descending by date)
  past.sort((a, b) => (b.endDate || b.date).localeCompare(a.endDate || a.date));

  return { upcoming, past };
}

export function getNextNotificationEvent(todayIso: string = getLocalTodayIso()): EventItem | null {
  const { upcoming } = getPartitionedEvents(todayIso);
  // Prioritize dated upcoming/active events so notifications rotate accurately as each date passes
  const nextDated = upcoming.find((e) => !e.isOngoing);
  return nextDated || upcoming[0] || null;
}

// NOTE: Keep events ordered chronologically by start date ascending.
export const EVENTS: EventItem[] = [
  {
    id: 'sunday-praise-worship-dec-06-2026',
    slug: 'sunday-praise-worship-dec-06-2026',
    title: 'Sunday Praise & Worship — Dr P G Vargis & Ps Lily Vargis',
    subtitle: 'Ministering in All Three Services',
    date: '2026-12-06',
    time: '7:30 AM – 9:30 AM | 9:30 AM – 11:30 AM | 11:30 AM – 1:30 PM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Worship',
    image: '/images/events/sunday-praise-worship-dec-06.jpg',
    featured: true,
    speakers: ['Dr P G Vargis', 'Ps Lily Vargis'],
    description:
      '"Loving God... Loving People... Inspiring the World..." — Matthew 22:37–40 & Acts 1:8\n\n' +
      'Join us on Sunday, 06 December 2026 for Praise & Worship with Dr P G Vargis & Ps Lily Vargis, ministering in all three services.\n\n' +
      '1st Service: 7:30 AM – 9:30 AM (Language: Kannada – Tamil)\n' +
      '2nd Service: 9:30 AM – 11:30 AM (Language: Malayalam – Kannada)\n' +
      '3rd Service: 11:30 AM – 1:30 PM (Language: English – Telugu)\n\n' +
      'Contact: 9850400800 | bethesdachurchag.org',
    schedule: [
      {
        day: '1st Service — 7:30 AM – 9:30 AM',
        items: ['Language: Kannada – Tamil', 'With Dr P G Vargis & Ps Lily Vargis'],
      },
      {
        day: '2nd Service — 9:30 AM – 11:30 AM',
        items: ['Language: Malayalam – Kannada', 'With Dr P G Vargis & Ps Lily Vargis'],
      },
      {
        day: '3rd Service — 11:30 AM – 1:30 PM',
        items: ['Language: English – Telugu', 'With Dr P G Vargis & Ps Lily Vargis'],
      },
    ],
  },
  {
    id: 'refresh-prayers-fasting-2026',
    slug: 'refresh-prayers-fasting-2026',
    title: 'REFRESH — Prayers and Fasting',
    subtitle: 'Re-Examine, Return and Renew',
    date: '2026-12-07',
    endDate: '2026-12-12',
    time: '10 AM – 1 PM | 2 PM – 4 PM | 6:30 PM – 8:30 PM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Prayer',
    image: '/images/events/1st.jpeg',
    featured: true,
    description:
      'A time to reexamine our lives, correct and make new decisions to live right.\n\n' +
      '"Let us test and examine our ways, and return to the Lord." — Lamentations 3:40\n\n' +
      'Everyday Timings: 10 AM to 1 PM | 2 PM to 4 PM | 6:30 PM to 8:30 PM\n' +
      'Fellowship Dinner for All: Monday to Thursday\n\n' +
      'Anointed men and Women will minister on all days.',
  },
  {
    id: 'blankets-distribution-2026',
    slug: 'blankets-distribution-2026',
    title: 'Blankets Distribution — For Poor & Homeless People',
    subtitle: 'Light the Way — Give Hope',
    date: '2026-12-14',
    endDate: '2026-12-31',
    displayDate: 'December 2026 • Christmas Outreach',
    isOngoing: true,
    time: 'Join us for the distribution',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Outreach',
    image: '/images/events/blankets-distribution-2026.jpg',
    featured: true,
    description:
      'Light the way — give hope.\n\n' +
      'Be part of the joy and join us for the Blankets Distribution for poor & homeless people.\n\n' +
      '"If you help the poor, you are lending to the LORD — and he will repay you!" — Proverbs 19:17\n\n' +
      'Loving God... Loving People... Inspiring the World\n' +
      'Bethesda AG Church, Rajajinagar | bethesdachurchag.org',
  },
  {
    id: 'or-hadash-youth-christmas-2026',
    slug: 'or-hadash-youth-christmas-2026',
    title: 'OR HADASH — Youth Christmas Program',
    subtitle: 'A New Light Has Come • Youth Department',
    date: '2026-12-19',
    time: '6:00 PM Onwards',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Youth',
    image: '/images/events/youth-christmas-or-hadash-2026.jpg',
    featured: true,
    description:
      'Bethesda AG Church, Rajajinagar Bangalore — Youth Department presents OR HADASH: A New Light Has Come.\n\n' +
      'Date: Saturday, 19th December 2026\n' +
      'Time: 6:00 PM Onwards\n\n' +
      'Loving God... Loving People... Inspiring the World — Matthew 22:37–40 & Acts 1:8\n' +
      'Contact: 9850400800 | bethesdachurchag.org',
  },
  {
    id: 'from-prophecy-to-promise-christmas-2026',
    slug: 'from-prophecy-to-promise-christmas-2026',
    title: 'From Prophecy to Promise — Christmas Service',
    subtitle: 'Isaiah 7:14 — Immanuel',
    date: '2026-12-25',
    time: '1st Service: 8:00 AM – 10:00 AM | 2nd Service: 10:00 AM – 12:00 PM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Worship',
    image: '/images/events/christmas-day-from-prophecy-to-promise-2026.jpg',
    featured: true,
    description:
      '"Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel." — Isaiah 7:14\n\n' +
      'Join us on Christmas Day, 25th December 2026 as we celebrate the promise fulfilled.\n\n' +
      '1st Service: 8:00 AM – 10:00 AM\n' +
      '2nd Service: 10:00 AM – 12:00 PM\n\n' +
      'Loving God... Loving People... Inspiring the World — Matthew 22:37–40 & Acts 1:8\n' +
      'Contact: 9850400800 | bethesdachurchag.org',
    schedule: [
      {
        day: '1st Service — 8:00 AM – 10:00 AM',
        items: ['25th December 2026', 'Bethesda AG Church, Rajajinagar, Bangalore'],
      },
      {
        day: '2nd Service — 10:00 AM – 12:00 PM',
        items: ['25th December 2026', 'Bethesda AG Church, Rajajinagar, Bangalore'],
      },
    ],
  },
  {
    id: 'thanksgiving-prayers-2026',
    slug: 'thanksgiving-prayers-2026',
    title: 'Thanksgiving Prayers',
    subtitle: 'As the Year Comes to an End',
    date: '2026-12-28',
    endDate: '2026-12-30',
    time: '11 AM – 2 PM | 6 PM – 9 PM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Prayer',
    image: '/images/events/thanksgiving-prayers-2026.jpg',
    featured: true,
    description:
      '"Give thanks to the Lord because he is good and his faithful love never ends. Let those he rescued from trouble and gathered from east, west, north, and south declare his goodness and rejoice in his lasting grace together today." — Psalm 107:1–3\n\n' +
      'Monday, 28th December to Wednesday, 30th December 2026\n' +
      'Everyday Timings: 11 AM to 2 PM | 6 PM to 9 PM\n' +
      'Followed by Dinner every night.\n' +
      'Translation Available in Hindi.\n\n' +
      'Anointed men and Women will minister on all days.',
  },
  {
    id: 'year-end-musical-worship-2026',
    slug: 'year-end-musical-worship-2026',
    title: 'Year-End Musical Worship & Gratitude Celebration',
    subtitle: 'Year-End Celebration',
    date: '2026-12-31',
    time: '11 AM – 1 PM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Worship',
    image: '/images/events/3rd.jpeg',
    featured: true,
    description:
      '"Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God." — Colossians 3:16–17\n\n' +
      'Join us as we close the year in worship, gratitude, and celebration of God\'s faithfulness.\n\n' +
      'Thursday, 31st December 2026 | 11 AM to 1 PM',
  },
  {
    id: 'crossover-watch-night-service-2026',
    slug: 'crossover-watch-night-service-2026',
    title: 'Crossover — Watch Night Service',
    subtitle: 'Deuteronomy 11:11–12',
    date: '2026-12-31',
    time: '8:30 PM – 12:30 AM',
    location: 'Bethesda AG Church, Rajajinagar, Bangalore',
    category: 'Worship',
    image: '/images/events/crossover-watch-night-service-2026.jpg',
    featured: true,
    description:
      '"But the land you are crossing the Jordan to take possession of is a land of mountains and valleys that drinks rain from heaven. It is a land the Lord your God cares for; the eyes of the Lord your God are continually on it from the beginning of the year to its end." — Deuteronomy 11: 11 - 12\n\n' +
      'Loving God... Loving People... Inspiring the World — Matthew 22:37–40 & Acts 1:8\n\n' +
      'Date: Thursday, 31st December 2026\n' +
      'Time: 8:30 PM to 12:30 AM\n\n' +
      'Contact: 9850400800 | bethesdachurchag.org',
  },
];

export const EVENT_CATEGORIES = ['All', 'Outreach', 'Youth', 'Prayer', 'Worship'];

// ── Ministries ────────────────────────────────────────────────
export const MINISTRIES = [
  {
    id: 'children',
    slug: 'children',
    name: 'Children Ministry',
    shortDesc: 'Nurturing young hearts in faith, fun, and friendship.',
    description:
      "Our Children Ministry provides a safe, engaging environment where children can learn about God's love through age-appropriate teaching, creative activities, and meaningful relationships. From nursery through elementary, every child is valued and loved.",
    image: '/images/ministries/children-ministry.jpeg',
    vision:
      "To raise a generation that knows God's Word, lives with purpose, and impacts the world.",
    leaders: ['Mary Philip'],
    meetingTime: 'Sundays 9:00 AM & 11:00 AM',
    ageGroup: 'Ages 0-12',
  },
  {
    id: 'youth',
    slug: 'youth',
    name: 'Youth Ministry',
    shortDesc: 'Empowering teens to discover their identity and purpose in Christ.',
    description:
      'Our Youth Ministry is a vibrant community where teenagers can explore their faith, build lasting friendships, and develop leadership skills. Through worship, small groups, and service projects, we help teens navigate life with biblical foundations.',
    image: '/images/ministries/youth-ministry.jpeg',
    vision:
      'To see every young person discover their God-given identity and live boldly for Christ.',
    leaders: ['Pastor David Joseph'],
    meetingTime: 'Fridays 7:00 PM',
    ageGroup: 'Ages 13-18',
  },
  {
    id: 'worship',
    slug: 'worship',
    name: 'Worship Ministry',
    shortDesc: "Leading the congregation into God's presence through music and praise.",
    description:
      "Our Worship Ministry brings together musicians, vocalists, and tech volunteers who are passionate about creating an atmosphere of authentic worship. We believe worship is more than music — it's a lifestyle of surrender and praise.",
    image: '/images/ministries/worship-ministry.jpeg',
    vision:
      "To create environments where people encounter God's presence through Spirit-led worship.",
    leaders: ['Ruth Mathews'],
    meetingTime: 'Rehearsals: Saturdays 4:00 PM',
    ageGroup: 'All ages',
  },
  {
    id: 'pastoral',
    slug: 'pastoral',
    name: 'Pastoral Ministry',
    shortDesc: 'Shepherding souls with compassion, counsel, and biblical wisdom.',
    description:
      'Our Pastoral Ministry is committed to caring for every member of the Bethesda family. Through counseling, visitation, discipleship, and prayer, our pastoral team walks alongside individuals and families in every season of life.',
    image: '/images/ministries/pastoral-ministry.jpeg',
    vision: 'To shepherd every soul with the love and wisdom of Christ.',
    leaders: ['Pastor Samuel Thomas', 'Pastor Grace Thomas'],
    meetingTime: 'By appointment',
    ageGroup: 'All ages',
  },
  {
    id: 'evangelism',
    slug: 'evangelism',
    name: 'Evangelism Ministry',
    shortDesc: 'Taking the Good News of Jesus to every street, home, and heart.',
    description:
      'Our Evangelism Ministry is passionate about sharing the Gospel with boldness and love. Through outreach programs, street evangelism, door-to-door visits, and community events, we carry the message of hope to those who have not yet heard.',
    image: '/images/ministries/evangelism-ministry.jpeg',
    vision:
      'To see every person in our city and beyond encounter the saving grace of Jesus Christ.',
    leaders: ['Pastor Samuel Thomas'],
    meetingTime: 'Saturdays 8:00 AM',
    ageGroup: 'All ages',
  },
  {
    id: 'translation',
    slug: 'translation',
    name: 'Translation Ministry',
    shortDesc: "Breaking language barriers so all can hear God's Word clearly.",
    description:
      "Our Translation Ministry ensures that the message of God's love is accessible to everyone, regardless of their language. We provide real-time translation and multilingual resources for our diverse congregation spanning Kannada, Tamil, Malayalam, Telugu, Hindi, and English.",
    image: '/images/ministries/translation-ministry.jpeg',
    vision: 'To make the Gospel accessible in every tongue spoken among our people.',
    leaders: ['Pastor Samuel Thomas'],
    meetingTime: 'All Sunday services',
    ageGroup: 'All ages',
  },
  {
    id: 'greeters',
    slug: 'greeters',
    name: 'Greeters Ministry',
    shortDesc: 'Welcoming every person who walks through our doors with warmth.',
    description:
      'Our Greeters Ministry is the first smile every visitor sees. Our dedicated team of welcomers ensures that every person who steps into Bethesda AG Church feels seen, valued, and at home from the moment they arrive.',
    image: '/images/ministries/greeters-ministry.jpeg',
    vision: 'To make every person feel genuinely welcomed and loved from their very first step.',
    leaders: ['John Peter'],
    meetingTime: 'Every Sunday service',
    ageGroup: 'All ages',
  },
  {
    id: 'hospitality',
    slug: 'hospitality',
    name: 'Hospitality Ministry',
    shortDesc: 'Creating a warm, welcoming atmosphere through fellowship and care.',
    description:
      'Our Hospitality Ministry serves the congregation and guests through the gift of fellowship. From preparing refreshments and meals for church events to organizing fellowship gatherings, this team reflects the warmth and generosity of Christ.',
    image: '/images/ministries/hospitality-ministry.jpeg',
    vision:
      "To reflect Christ's love through genuine hospitality, making every gathering a celebration of community.",
    leaders: ['Pastor Grace Thomas'],
    meetingTime: 'All church events',
    ageGroup: 'All ages',
  },
  {
    id: 'facilities',
    slug: 'facilities',
    name: 'Facilities & Maintenance Ministry',
    shortDesc: 'Keeping our house of God beautiful, safe, and ready for worship.',
    description:
      'Our Facilities & Maintenance Ministry is the backbone of our physical church operations. This dedicated team ensures our worship spaces, classrooms, and grounds are always clean, well-maintained, and prepared to welcome the congregation.',
    image: '/images/ministries/facilities-maintenance-ministry.jpeg',
    vision: 'To honor God by caring excellently for the space where His people gather.',
    leaders: ['John Peter'],
    meetingTime: 'Weekly service',
    ageGroup: 'All ages',
  },
  {
    id: 'media',
    slug: 'media',
    name: 'Media Ministry',
    shortDesc: "Amplifying God's message through technology, sound, and visuals.",
    description:
      'Our Media Ministry handles all audio, video, photography, live streaming, and digital communication for Bethesda AG Church. From Sunday services to special events, this team works tirelessly behind the scenes to ensure every message is heard clearly and reaches far beyond our walls.',
    image: '/images/ministries/media-ministry.jpeg',
    vision:
      'To use technology and creativity as powerful tools to spread the Gospel to every corner of the world.',
    leaders: ['Ruth Mathews'],
    meetingTime: 'All Sunday services & events',
    ageGroup: 'All ages',
  },
  {
    id: 'prayer',
    slug: 'prayer-ministry',
    name: 'Prayer Ministry',
    shortDesc: 'Interceding for the church, community, and nations.',
    description:
      "Our Prayer Ministry is the backbone of everything we do. We believe in the power of corporate and individual prayer to transform lives, heal the broken, and advance God's kingdom.",
    image: '/images/ministries/prayer-ministry.jpeg',
    vision: 'To be a house of prayer for all nations.',
    leaders: ['Pastor Samuel Thomas'],
    meetingTime: 'Wednesdays 7:00 PM, Daily 6:00 AM',
    ageGroup: 'All ages',
  },
];

// ── Testimonials ──────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Priya Sharma',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    testimony:
      "Bethesda AG Church has been my spiritual home for the past five years. The warmth, the teaching, and the genuine love of this community have transformed my life. I walked in broken and found healing through God's grace and the support of this family.",
    date: '2026-06-15',
    category: 'Healing',
  },
  {
    id: 'test-2',
    name: 'Rahul Menon',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    testimony:
      "As a young professional new to Bangalore, I was searching for community. The youth ministry at Bethesda not only welcomed me but gave me a family. I've grown in faith and purpose more in the last two years than I ever imagined possible.",
    date: '2026-05-22',
    category: 'Community',
  },
  {
    id: 'test-3',
    name: 'Anita Thomas',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    testimony:
      "The women's ministry helped me through the most difficult season of my life. The prayer support, mentorship, and biblical teaching gave me strength I didn't know I had. God is faithful, and this church lives that truth.",
    date: '2026-04-10',
    category: 'Faith',
  },
  {
    id: 'test-4',
    name: 'Daniel Raj',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    testimony:
      "My family was going through a crisis when we first visited Bethesda. The pastors prayed with us, the congregation embraced us, and God did a miracle in our marriage. We've been serving here ever since.",
    date: '2026-03-18',
    category: 'Restoration',
  },
];

// ── Small Groups ──────────────────────────────────────────────
export const SMALL_GROUPS = [
  {
    id: 'sg-1',
    name: 'Faith Builders',
    day: 'Tuesday',
    time: '7:00 PM',
    location: 'Rajajinagar',
    leader: 'John Peter',
    type: 'Bible Study',
    ageGroup: 'Adults',
    description: 'A deep-dive Bible study group exploring Scripture together.',
    spotsAvailable: 4,
  },
  {
    id: 'sg-2',
    name: 'Young Professionals',
    day: 'Wednesday',
    time: '7:30 PM',
    location: 'Malleswaram',
    leader: 'Pastor David Joseph',
    type: 'Fellowship',
    ageGroup: 'Young Adults',
    description: 'A community for working professionals navigating faith and career.',
    spotsAvailable: 6,
  },
  {
    id: 'sg-3',
    name: 'Couples Connect',
    day: 'Friday',
    time: '7:00 PM',
    location: 'Basaveshwaranagar',
    leader: 'Pastor Samuel Thomas',
    type: 'Marriage',
    ageGroup: 'Couples',
    description: 'Growing stronger marriages through biblical principles.',
    spotsAvailable: 2,
  },
  {
    id: 'sg-4',
    name: 'Women of the Word',
    day: 'Thursday',
    time: '10:00 AM',
    location: 'Church Campus',
    leader: 'Pastor Grace Thomas',
    type: 'Bible Study',
    ageGroup: 'Women',
    description: "Women digging deep into God's Word together.",
    spotsAvailable: 8,
  },
  {
    id: 'sg-5',
    name: 'Kingdom Warriors',
    day: 'Saturday',
    time: '6:00 AM',
    location: 'Church Campus',
    leader: 'John Peter',
    type: 'Prayer',
    ageGroup: 'Men',
    description: 'Men committed to prayer, accountability, and growth.',
    spotsAvailable: 5,
  },
];

// ── Blog Posts ─────────────────────────────────────────────────
export const BLOG_POSTS = [
  {
    id: 'finding-peace',
    slug: 'finding-peace-in-uncertain-times',
    title: 'Finding Peace in Uncertain Times',
    excerpt:
      "In a world filled with uncertainty, God's peace remains our anchor. Discover how to cultivate inner peace through faith and trust.",
    content:
      'Life has a way of throwing unexpected challenges our way. Whether it\'s a health crisis, financial difficulty, or relational struggle, uncertainty can shake us to our core.\n\nBut Scripture reminds us: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid." (John 14:27)\n\nHere are three practical ways to cultivate peace in uncertain times:\n\n**1. Anchor Your Mind in Scripture**\nWhen anxiety rises, return to God\'s promises. His Word is the foundation that does not shift.\n\n**2. Practice Gratitude Daily**\nGratitude redirects our focus from what we lack to what God has already provided.\n\n**3. Lean Into Community**\nYou were never meant to walk through difficulty alone. Share your burdens with trusted believers.',
    author: 'Pastor Samuel Thomas',
    date: '2026-08-05',
    category: 'Faith',
    image: IMAGES.nature,
    readTime: '5 min read',
    featured: true,
  },
  {
    id: 'power-of-worship',
    slug: 'the-power-of-worship-beyond-sunday',
    title: 'The Power of Worship Beyond Sunday',
    excerpt:
      "Worship isn't limited to Sunday mornings. Learn how to make worship a lifestyle that transforms every area of your life.",
    content:
      "When we think of worship, we often picture a Sunday morning service — the band playing, hands raised, voices singing. And while corporate worship is powerful and essential, God invites us into something much more expansive.\n\nWorship is a lifestyle. It's how we respond to God in every moment of every day.",
    author: 'Ruth Mathews',
    date: '2026-07-28',
    category: 'Devotional',
    image: IMAGES.worship2,
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 'raising-faithful-kids',
    slug: 'raising-faithful-kids-in-digital-age',
    title: 'Raising Faithful Kids in a Digital Age',
    excerpt:
      'Navigate the challenges of parenting in the digital era while grounding your children in biblical values and authentic faith.',
    content:
      "Parenting has always been challenging, but the digital age adds layers of complexity that previous generations never faced. How do we raise children who love God in a world that's constantly vying for their attention?",
    author: 'Mary Philip',
    date: '2026-07-20',
    category: 'Family',
    image: IMAGES.family,
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 'missions-heart',
    slug: 'developing-a-missions-heart',
    title: 'Developing a Missions Heart',
    excerpt:
      "God's heart beats for the nations. Discover how you can participate in the Great Commission from right where you are.",
    content:
      "Missions isn't just for missionaries. Every believer is called to participate in God's global mission — whether through prayer, giving, going, or sending.",
    author: 'Pastor Samuel Thomas',
    date: '2026-07-12',
    category: 'Missions',
    image: IMAGES.missions,
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 'youth-identity',
    slug: 'identity-crisis-and-the-gospel',
    title: 'Identity Crisis and the Gospel',
    excerpt:
      'Young people today face an identity crisis. The Gospel offers a radical answer to the question, "Who am I?"',
    content:
      'In an age of social media, peer pressure, and cultural confusion, young people are struggling with the fundamental question of identity more than ever before.',
    author: 'Pastor David Joseph',
    date: '2026-07-05',
    category: 'Youth',
    image: IMAGES.youth,
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 'prayer-guide',
    slug: 'a-simple-guide-to-daily-prayer',
    title: 'A Simple Guide to Daily Prayer',
    excerpt:
      "Struggling with your prayer life? Here's a simple, practical framework to help you connect with God daily.",
    content:
      "Many believers struggle with consistency in prayer. It's not that we don't want to pray — it's that we don't always know how to sustain a meaningful prayer life.",
    author: 'Pastor Grace Thomas',
    date: '2026-06-28',
    category: 'Devotional',
    image: IMAGES.bible,
    readTime: '3 min read',
    featured: false,
  },
];

export const BLOG_CATEGORIES = [
  'All',
  'Faith',
  'Devotional',
  'Family',
  'Youth',
  'Church',
  'Missions',
  'Announcements',
];

// ── Devotionals ───────────────────────────────────────────────
export const DEVOTIONALS = [
  {
    id: 'dev-1',
    date: '2026-08-10',
    title: 'Rest in His Presence',
    scripture: 'Psalm 46:10 — "Be still, and know that I am God."',
    reflection:
      "In the hustle of daily life, God invites us to pause. Stillness isn't about doing nothing — it's about positioning our hearts to hear His voice. Today, take five minutes to simply sit in God's presence without an agenda. Let Him speak to your heart.",
    prayer:
      'Lord, teach me to be still. In the noise and demands of life, help me find my rest in You. Quiet my anxious thoughts and fill me with Your peace. Amen.',
  },
  {
    id: 'dev-2',
    date: '2026-08-09',
    title: 'Strength for Today',
    scripture: 'Isaiah 40:31 — "But those who hope in the Lord will renew their strength."',
    reflection:
      "Weariness is real. Whether it's physical, emotional, or spiritual, there are seasons when we feel depleted. But God's promise is renewal — not on our timetable, but His. The invitation is to wait with expectation, trusting that fresh strength is coming.",
    prayer:
      'Father, I bring my weariness before You. Renew my strength as I place my hope in You. Give me wings like eagles to rise above my circumstances. Amen.',
  },
  {
    id: 'dev-3',
    date: '2026-08-08',
    title: 'Chosen and Loved',
    scripture: '1 Peter 2:9 — "You are a chosen people, a royal priesthood."',
    reflection:
      "Before you accomplished anything, God chose you. Your worth isn't determined by productivity, popularity, or performance. You are chosen. You are loved. Let this truth anchor you today.",
    prayer:
      'God, thank You for choosing me. Help me live from a place of identity rather than striving. I am Yours, and that is enough. Amen.',
  },
];

// ── Gallery Items ─────────────────────────────────────────────
export const GALLERY_CATEGORIES = [
  'All',
  'Refresh - Fasting & Prayers',
  'Outreach',
  'Blanket Distribution',
  'From Prophecy to Promise — Christmas Service',
] as const;

export interface GalleryItem {
  id: string;
  image: string;
  category?: string;
  aspect?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "christmas-photo-01", image: "/images/gallery/christmas/christmas-01.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-02", image: "/images/gallery/christmas/christmas-02.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-03", image: "/images/gallery/christmas/christmas-03.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-04", image: "/images/gallery/christmas/christmas-04.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-05", image: "/images/gallery/christmas/christmas-05.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-06", image: "/images/gallery/christmas/christmas-06.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-07", image: "/images/gallery/christmas/christmas-07.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-08", image: "/images/gallery/christmas/christmas-08.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-09", image: "/images/gallery/christmas/christmas-09.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-10", image: "/images/gallery/christmas/christmas-10.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-11", image: "/images/gallery/christmas/christmas-11.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-12", image: "/images/gallery/christmas/christmas-12.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-13", image: "/images/gallery/christmas/christmas-13.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-14", image: "/images/gallery/christmas/christmas-14.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-15", image: "/images/gallery/christmas/christmas-15.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-16", image: "/images/gallery/christmas/christmas-16.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-17", image: "/images/gallery/christmas/christmas-17.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-18", image: "/images/gallery/christmas/christmas-18.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-19", image: "/images/gallery/christmas/christmas-19.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-20", image: "/images/gallery/christmas/christmas-20.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-21", image: "/images/gallery/christmas/christmas-21.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-22", image: "/images/gallery/christmas/christmas-22.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-23", image: "/images/gallery/christmas/christmas-23.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-24", image: "/images/gallery/christmas/christmas-24.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-25", image: "/images/gallery/christmas/christmas-25.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-26", image: "/images/gallery/christmas/christmas-26.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-27", image: "/images/gallery/christmas/christmas-27.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-28", image: "/images/gallery/christmas/christmas-28.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-29", image: "/images/gallery/christmas/christmas-29.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-30", image: "/images/gallery/christmas/christmas-30.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-31", image: "/images/gallery/christmas/christmas-31.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-32", image: "/images/gallery/christmas/christmas-32.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-33", image: "/images/gallery/christmas/christmas-33.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-34", image: "/images/gallery/christmas/christmas-34.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-35", image: "/images/gallery/christmas/christmas-35.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-36", image: "/images/gallery/christmas/christmas-36.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-37", image: "/images/gallery/christmas/christmas-37.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-38", image: "/images/gallery/christmas/christmas-38.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-39", image: "/images/gallery/christmas/christmas-39.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-40", image: "/images/gallery/christmas/christmas-40.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-41", image: "/images/gallery/christmas/christmas-41.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-42", image: "/images/gallery/christmas/christmas-42.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-43", image: "/images/gallery/christmas/christmas-43.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-44", image: "/images/gallery/christmas/christmas-44.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-45", image: "/images/gallery/christmas/christmas-45.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-46", image: "/images/gallery/christmas/christmas-46.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-47", image: "/images/gallery/christmas/christmas-47.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-48", image: "/images/gallery/christmas/christmas-48.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-49", image: "/images/gallery/christmas/christmas-49.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-50", image: "/images/gallery/christmas/christmas-50.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-51", image: "/images/gallery/christmas/christmas-51.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-52", image: "/images/gallery/christmas/christmas-52.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-53", image: "/images/gallery/christmas/christmas-53.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-54", image: "/images/gallery/christmas/christmas-54.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-55", image: "/images/gallery/christmas/christmas-55.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-56", image: "/images/gallery/christmas/christmas-56.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-57", image: "/images/gallery/christmas/christmas-57.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-58", image: "/images/gallery/christmas/christmas-58.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-59", image: "/images/gallery/christmas/christmas-59.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-60", image: "/images/gallery/christmas/christmas-60.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-61", image: "/images/gallery/christmas/christmas-61.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-62", image: "/images/gallery/christmas/christmas-62.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-63", image: "/images/gallery/christmas/christmas-63.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-64", image: "/images/gallery/christmas/christmas-64.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-65", image: "/images/gallery/christmas/christmas-65.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-66", image: "/images/gallery/christmas/christmas-66.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-67", image: "/images/gallery/christmas/christmas-67.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-68", image: "/images/gallery/christmas/christmas-68.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-69", image: "/images/gallery/christmas/christmas-69.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-70", image: "/images/gallery/christmas/christmas-70.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-71", image: "/images/gallery/christmas/christmas-71.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-72", image: "/images/gallery/christmas/christmas-72.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "christmas-photo-73", image: "/images/gallery/christmas/christmas-73.jpeg", category: "From Prophecy to Promise — Christmas Service" },
  { id: "outreach-photo-01", image: "/images/gallery/outreach/outreach-01.jpeg", category: "Outreach" },
  { id: "outreach-photo-02", image: "/images/gallery/outreach/outreach-02.jpeg", category: "Outreach" },
  { id: "outreach-photo-03", image: "/images/gallery/outreach/outreach-03.jpeg", category: "Outreach" },
  { id: "outreach-photo-04", image: "/images/gallery/outreach/outreach-04.jpeg", category: "Outreach" },
  { id: "outreach-photo-05", image: "/images/gallery/outreach/outreach-05.jpeg", category: "Outreach" },
  { id: "outreach-photo-06", image: "/images/gallery/outreach/outreach-06.jpeg", category: "Outreach" },
  { id: "outreach-photo-07", image: "/images/gallery/outreach/outreach-07.jpeg", category: "Outreach" },
  { id: "outreach-photo-08", image: "/images/gallery/outreach/outreach-08.jpeg", category: "Outreach" },
  { id: "outreach-photo-09", image: "/images/gallery/outreach/outreach-09.jpeg", category: "Outreach" },
  { id: "outreach-photo-10", image: "/images/gallery/outreach/outreach-10.jpeg", category: "Outreach" },
  { id: "outreach-photo-11", image: "/images/gallery/outreach/outreach-11.jpeg", category: "Outreach" },
  { id: "outreach-photo-12", image: "/images/gallery/outreach/outreach-12.jpeg", category: "Outreach" },
  { id: "outreach-photo-13", image: "/images/gallery/outreach/outreach-13.jpeg", category: "Outreach" },
  { id: "outreach-photo-14", image: "/images/gallery/outreach/outreach-14.jpeg", category: "Outreach" },
  { id: "outreach-photo-15", image: "/images/gallery/outreach/outreach-15.jpeg", category: "Outreach" },
  { id: "outreach-photo-16", image: "/images/gallery/outreach/outreach-16.jpeg", category: "Outreach" },
  { id: "outreach-photo-17", image: "/images/gallery/outreach/outreach-17.jpeg", category: "Outreach" },
  { id: "outreach-photo-18", image: "/images/gallery/outreach/outreach-18.jpeg", category: "Outreach" },
  { id: "outreach-photo-19", image: "/images/gallery/outreach/outreach-19.jpeg", category: "Outreach" },
  { id: "outreach-photo-20", image: "/images/gallery/outreach/outreach-20.jpeg", category: "Outreach" },
  { id: "outreach-photo-21", image: "/images/gallery/outreach/outreach-21.jpeg", category: "Outreach" },
  { id: "outreach-photo-22", image: "/images/gallery/outreach/outreach-22.jpeg", category: "Outreach" },
  { id: "outreach-photo-23", image: "/images/gallery/outreach/outreach-23.jpeg", category: "Outreach" },
  { id: "outreach-photo-24", image: "/images/gallery/outreach/outreach-24.jpeg", category: "Outreach" },
  { id: "outreach-photo-25", image: "/images/gallery/outreach/outreach-25.jpeg", category: "Outreach" },
  { id: "outreach-photo-26", image: "/images/gallery/outreach/outreach-26.jpeg", category: "Outreach" },
  { id: "outreach-photo-27", image: "/images/gallery/outreach/outreach-27.jpeg", category: "Outreach" },
  { id: "outreach-photo-28", image: "/images/gallery/outreach/outreach-28.jpeg", category: "Outreach" },
  { id: "outreach-photo-29", image: "/images/gallery/outreach/outreach-29.jpeg", category: "Outreach" },
  { id: "outreach-photo-30", image: "/images/gallery/outreach/outreach-30.jpeg", category: "Outreach" },
  { id: "outreach-photo-31", image: "/images/gallery/outreach/outreach-31.jpeg", category: "Outreach" },
  { id: "outreach-photo-32", image: "/images/gallery/outreach/outreach-32.jpeg", category: "Outreach" },
  { id: "outreach-photo-33", image: "/images/gallery/outreach/outreach-33.jpeg", category: "Outreach" },
  { id: "outreach-photo-34", image: "/images/gallery/outreach/outreach-34.jpeg", category: "Outreach" },
  { id: "outreach-photo-35", image: "/images/gallery/outreach/outreach-35.jpeg", category: "Outreach" },
  { id: "outreach-photo-36", image: "/images/gallery/outreach/outreach-36.jpeg", category: "Outreach" },
  { id: "blanket-distribution-photo-01", image: "/images/gallery/blanket-distribution/blanket-distribution-01.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-02", image: "/images/gallery/blanket-distribution/blanket-distribution-02.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-03", image: "/images/gallery/blanket-distribution/blanket-distribution-03.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-04", image: "/images/gallery/blanket-distribution/blanket-distribution-04.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-05", image: "/images/gallery/blanket-distribution/blanket-distribution-05.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-06", image: "/images/gallery/blanket-distribution/blanket-distribution-06.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-07", image: "/images/gallery/blanket-distribution/blanket-distribution-07.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-08", image: "/images/gallery/blanket-distribution/blanket-distribution-08.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-09", image: "/images/gallery/blanket-distribution/blanket-distribution-09.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-10", image: "/images/gallery/blanket-distribution/blanket-distribution-10.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-11", image: "/images/gallery/blanket-distribution/blanket-distribution-11.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-12", image: "/images/gallery/blanket-distribution/blanket-distribution-12.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-13", image: "/images/gallery/blanket-distribution/blanket-distribution-13.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-14", image: "/images/gallery/blanket-distribution/blanket-distribution-14.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-15", image: "/images/gallery/blanket-distribution/blanket-distribution-15.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-16", image: "/images/gallery/blanket-distribution/blanket-distribution-16.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-17", image: "/images/gallery/blanket-distribution/blanket-distribution-17.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-18", image: "/images/gallery/blanket-distribution/blanket-distribution-18.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-19", image: "/images/gallery/blanket-distribution/blanket-distribution-19.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-20", image: "/images/gallery/blanket-distribution/blanket-distribution-20.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-21", image: "/images/gallery/blanket-distribution/blanket-distribution-21.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-22", image: "/images/gallery/blanket-distribution/blanket-distribution-22.jpeg", category: "Blanket Distribution" },
  { id: "blanket-distribution-photo-23", image: "/images/gallery/blanket-distribution/blanket-distribution-23.jpeg", category: "Blanket Distribution" },
  { id: "refresh-photo-01", image: "/images/gallery/refresh/refresh-01.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-02", image: "/images/gallery/refresh/refresh-02.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-03", image: "/images/gallery/refresh/refresh-03.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-04", image: "/images/gallery/refresh/refresh-04.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-05", image: "/images/gallery/refresh/refresh-05.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-06", image: "/images/gallery/refresh/refresh-06.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-07", image: "/images/gallery/refresh/refresh-07.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-08", image: "/images/gallery/refresh/refresh-08.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-09", image: "/images/gallery/refresh/refresh-09.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-10", image: "/images/gallery/refresh/refresh-10.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-11", image: "/images/gallery/refresh/refresh-11.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-12", image: "/images/gallery/refresh/refresh-12.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-13", image: "/images/gallery/refresh/refresh-13.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-14", image: "/images/gallery/refresh/refresh-14.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-15", image: "/images/gallery/refresh/refresh-15.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-16", image: "/images/gallery/refresh/refresh-16.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-17", image: "/images/gallery/refresh/refresh-17.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-18", image: "/images/gallery/refresh/refresh-18.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-19", image: "/images/gallery/refresh/refresh-19.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-20", image: "/images/gallery/refresh/refresh-20.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-21", image: "/images/gallery/refresh/refresh-21.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-22", image: "/images/gallery/refresh/refresh-22.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-23", image: "/images/gallery/refresh/refresh-23.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-24", image: "/images/gallery/refresh/refresh-24.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-25", image: "/images/gallery/refresh/refresh-25.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-26", image: "/images/gallery/refresh/refresh-26.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-27", image: "/images/gallery/refresh/refresh-27.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "refresh-photo-28", image: "/images/gallery/refresh/refresh-28.jpeg", category: "Refresh - Fasting & Prayers" },
  { id: "bagc-photo-01", image: "/images/gallery/bagc-01.jpeg", aspect: "portrait" },
  { id: "bagc-photo-02", image: "/images/gallery/bagc-02.jpeg", aspect: "portrait" },
  { id: "bagc-photo-03", image: "/images/gallery/bagc-03.jpeg", aspect: "portrait" },
  { id: "bagc-photo-04", image: "/images/gallery/bagc-04.jpeg", aspect: "landscape" },
  { id: "bagc-photo-05", image: "/images/gallery/bagc-05.jpeg", aspect: "portrait" },
  { id: "bagc-photo-06", image: "/images/gallery/bagc-06.jpeg", aspect: "portrait" },
  { id: "bagc-photo-07", image: "/images/gallery/bagc-07.jpeg", aspect: "landscape" },
  { id: "bagc-photo-08", image: "/images/gallery/bagc-08.jpeg", aspect: "portrait" },
  { id: "bagc-photo-09", image: "/images/gallery/bagc-09.jpeg", aspect: "portrait" },
  { id: "bagc-photo-10", image: "/images/gallery/bagc-10.jpeg", aspect: "portrait" },
  { id: "bagc-photo-11", image: "/images/gallery/bagc-11.jpeg", aspect: "landscape" },
  { id: "bagc-photo-12", image: "/images/gallery/bagc-12.jpeg", aspect: "portrait" },
  { id: "bagc-photo-13", image: "/images/gallery/bagc-13.jpeg", aspect: "portrait" },
  { id: "bagc-photo-14", image: "/images/gallery/bagc-14.jpeg", aspect: "portrait" },
  { id: "bagc-photo-15", image: "/images/gallery/bagc-15.jpeg", aspect: "landscape" },
  { id: "bagc-photo-16", image: "/images/gallery/bagc-16.jpeg", aspect: "portrait" },
  { id: "bagc-photo-17", image: "/images/gallery/bagc-17.jpeg", aspect: "portrait" },
  { id: "bagc-photo-18", image: "/images/gallery/bagc-18.jpeg", aspect: "landscape" },
  { id: "bagc-photo-19", image: "/images/gallery/bagc-19.jpeg", aspect: "portrait" },
  { id: "bagc-photo-20", image: "/images/gallery/bagc-20.jpeg", aspect: "portrait" },
  { id: "bagc-photo-21", image: "/images/gallery/bagc-21.jpeg", aspect: "landscape" },
  { id: "bagc-photo-22", image: "/images/gallery/bagc-22.jpeg", aspect: "portrait" },
  { id: "bagc-photo-23", image: "/images/gallery/bagc-23.jpeg", aspect: "portrait" },
  { id: "bagc-photo-24", image: "/images/gallery/bagc-24.jpeg", aspect: "portrait" },
  { id: "bagc-photo-25", image: "/images/gallery/bagc-25.jpeg", aspect: "landscape" },
  { id: "bagc-photo-26", image: "/images/gallery/bagc-26.jpeg", aspect: "portrait" },
  { id: "bagc-photo-27", image: "/images/gallery/bagc-27.jpeg", aspect: "portrait" },
  { id: "bagc-photo-28", image: "/images/gallery/bagc-28.jpeg", aspect: "portrait" },
  { id: "bagc-photo-29", image: "/images/gallery/bagc-29.jpeg", aspect: "landscape" },
  { id: "bagc-photo-30", image: "/images/gallery/bagc-30.jpeg", aspect: "portrait" },
  { id: "bagc-photo-31", image: "/images/gallery/bagc-31.jpeg", aspect: "portrait" },
  { id: "bagc-photo-32", image: "/images/gallery/bagc-32.jpeg", aspect: "landscape" },
  { id: "bagc-photo-33", image: "/images/gallery/bagc-33.jpeg", aspect: "portrait" },
  { id: "bagc-photo-34", image: "/images/gallery/bagc-34.jpeg", aspect: "portrait" },
  { id: "bagc-photo-35", image: "/images/gallery/bagc-35.jpeg", aspect: "portrait" },
  { id: "bagc-photo-36", image: "/images/gallery/bagc-36.jpeg", aspect: "landscape" },
  { id: "bagc-photo-37", image: "/images/gallery/bagc-37.jpeg", aspect: "portrait" },
  { id: "bagc-photo-38", image: "/images/gallery/bagc-38.jpeg", aspect: "portrait" },
  { id: "bagc-photo-39", image: "/images/gallery/bagc-39.jpeg", aspect: "portrait" },
  { id: "bagc-photo-40", image: "/images/gallery/bagc-40.jpeg", aspect: "landscape" },
  { id: "bagc-photo-41", image: "/images/gallery/bagc-41.jpeg", aspect: "portrait" },
  { id: "bagc-photo-42", image: "/images/gallery/bagc-42.jpeg", aspect: "portrait" },
  { id: "bagc-photo-43", image: "/images/gallery/bagc-43.jpeg", aspect: "landscape" },
  { id: "bagc-photo-44", image: "/images/gallery/bagc-44.jpeg", aspect: "portrait" },
  { id: "bagc-photo-45", image: "/images/gallery/bagc-45.jpeg", aspect: "portrait" },
  { id: "bagc-photo-46", image: "/images/gallery/bagc-46.jpeg", aspect: "portrait" },
  { id: "bagc-photo-47", image: "/images/gallery/bagc-47.jpeg", aspect: "landscape" },
  { id: "bagc-photo-48", image: "/images/gallery/bagc-48.jpeg", aspect: "portrait" },
  { id: "bagc-photo-49", image: "/images/gallery/bagc-49.jpeg", aspect: "portrait" },
  { id: "bagc-photo-50", image: "/images/gallery/bagc-50.jpeg", aspect: "portrait" },
  { id: "bagc-photo-51", image: "/images/gallery/bagc-51.jpeg", aspect: "landscape" },
  { id: "bagc-photo-52", image: "/images/gallery/bagc-52.jpeg", aspect: "portrait" },
  { id: "bagc-photo-53", image: "/images/gallery/bagc-53.jpeg", aspect: "portrait" },
  { id: "bagc-photo-54", image: "/images/gallery/bagc-54.jpeg", aspect: "landscape" },
  { id: "bagc-photo-55", image: "/images/gallery/bagc-55.jpeg", aspect: "portrait" },
  { id: "bagc-photo-56", image: "/images/gallery/bagc-56.jpeg", aspect: "portrait" },
];

// ── Admin Dashboard Stats ─────────────────────────────────────
export const ADMIN_STATS = {
  visitors: { value: 12847, change: '+12.5%', trend: 'up' as const },
  prayerRequests: { value: 48, change: '+8.3%', trend: 'up' as const },
  eventRegistrations: { value: 234, change: '+22.1%', trend: 'up' as const },
  upcomingEvents: { value: 6, change: '0', trend: 'neutral' as const },
  sermonViews: { value: 5621, change: '+15.7%', trend: 'up' as const },
  donations: { value: 185000, change: '+5.2%', trend: 'up' as const },
};

export const ADMIN_CHART_DATA = {
  visitors: [
    { month: 'Jan', value: 8200 },
    { month: 'Feb', value: 9100 },
    { month: 'Mar', value: 9800 },
    { month: 'Apr', value: 10400 },
    { month: 'May', value: 11200 },
    { month: 'Jun', value: 11800 },
    { month: 'Jul', value: 12300 },
    { month: 'Aug', value: 12847 },
  ],
  sermonViews: [
    { month: 'Jan', value: 3200 },
    { month: 'Feb', value: 3800 },
    { month: 'Mar', value: 4100 },
    { month: 'Apr', value: 4500 },
    { month: 'May', value: 4900 },
    { month: 'Jun', value: 5100 },
    { month: 'Jul', value: 5400 },
    { month: 'Aug', value: 5621 },
  ],
  donations: [
    { month: 'Jan', value: 145000 },
    { month: 'Feb', value: 152000 },
    { month: 'Mar', value: 148000 },
    { month: 'Apr', value: 165000 },
    { month: 'May', value: 170000 },
    { month: 'Jun', value: 175000 },
    { month: 'Jul', value: 180000 },
    { month: 'Aug', value: 185000 },
  ],
  events: [
    { month: 'Jan', value: 120 },
    { month: 'Feb', value: 145 },
    { month: 'Mar', value: 165 },
    { month: 'Apr', value: 180 },
    { month: 'May', value: 195 },
    { month: 'Jun', value: 210 },
    { month: 'Jul', value: 225 },
    { month: 'Aug', value: 234 },
  ],
};

// ── Member mock data ──────────────────────────────────────────
export const MOCK_MEMBER = {
  id: 'member-1',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  phone: '+91 98765 43210',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  memberSince: '2022-03-15',
  groups: ['Faith Builders', 'Women of the Word'],
  savedSermons: ['walking-in-faith', 'the-power-of-prayer'],
  givingHistory: [
    { date: '2026-08-01', amount: 2500, type: 'Monthly' },
    { date: '2026-07-01', amount: 2500, type: 'Monthly' },
    { date: '2026-06-15', amount: 5000, type: 'One Time' },
    { date: '2026-06-01', amount: 2500, type: 'Monthly' },
  ],
};

// ── AI Chat mock responses ────────────────────────────────────
export const AI_RESPONSES: Record<string, string> = {
  'What time is Sunday service?':
    "Our Sunday services are at 9:00 AM (English Celebration Service), 11:00 AM (Kannada Worship), and 6:30 PM (Evening Service - Multilingual). We'd love to see you there!",
  'Where is the church?':
    'Bethesda AG Church is located at 36-B, 42nd Cross, 8th Main Rd, 4th Block, Rajajinagar, Bengaluru, Karnataka 560010. We have parking available on campus. See you soon!',
  'How can I request prayer?':
    "You can submit a prayer request through our Prayer page at /prayer. You can choose to remain anonymous if you prefer. Our prayer team prays over every request received. We're here for you.",
  'How do I register for an event?':
    'Visit our Events page at /events to see all upcoming events. Click on any event to see details and register. Registration is quick and easy!',
  'What ministries are available?':
    'We have ministries for everyone! Kids, Youth, Young Adults, Men, Women, Worship, Prayer, Missions, and Community Outreach. Visit /ministries to learn more about each one and find where you belong.',
};

export const AI_SUGGESTIONS = [
  'What time is Sunday service?',
  'Where is the church?',
  'How can I request prayer?',
  'How do I register for an event?',
  'What ministries are available?',
];

// ── Visit page data ───────────────────────────────────────────
export const VISIT_CARDS = [
  {
    icon: 'Clock',
    title: 'Service Times',
    description: 'Sundays at 7:30 AM, 9:30 AM, 11:30 AM, 6:30 PM.',
  },
  {
    icon: 'MapPin',
    title: 'Location',
    description: 'Rajajinagar, Bengaluru. Easy access from major roads with clear signage.',
  },
  {
    icon: 'Car',
    title: 'Parking',
    description:
      'Free parking available on campus. Overflow parking nearby with shuttle service on Sundays.',
  },
  {
    icon: 'Baby',
    title: 'Kids',
    description: 'Safe, fun children programs available during all services for ages 0-12.',
  },
  {
    icon: 'Accessibility',
    title: 'Accessibility',
    description:
      'Wheelchair accessible facilities, hearing assistance, and reserved seating available.',
  },
  {
    icon: 'Heart',
    title: 'What to Expect',
    description:
      'Warm welcome, contemporary worship, biblical teaching, and genuine community. Come as you are!',
  },
];

// ── Resource cards ────────────────────────────────────────────
export const RESOURCES = [
  { icon: 'BookOpen', title: 'Bible', description: 'Read and study Scripture online.', href: '#' },
  {
    icon: 'Sunrise',
    title: 'Devotionals',
    description: 'Daily reflections to start your day.',
    href: '/resources/devotionals',
  },
  {
    icon: 'FileText',
    title: 'Sermon Notes',
    description: 'Download notes from recent messages.',
    href: '/messages',
  },
  { icon: 'Download', title: 'Downloads', description: 'Free resources for growth.', href: '#' },
];

// ── Beliefs ───────────────────────────────────────────────────
export const BELIEFS = [
  {
    title: 'The Bible',
    description:
      'We believe the Bible is the inspired, infallible Word of God — our ultimate authority for faith and practice.',
  },
  {
    title: 'God',
    description:
      'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.',
  },
  {
    title: 'Jesus Christ',
    description:
      'We believe in the deity of Jesus Christ, His virgin birth, sinless life, atoning death, bodily resurrection, and coming return.',
  },
  {
    title: 'The Holy Spirit',
    description:
      'We believe in the present ministry of the Holy Spirit who empowers believers for godly living and service.',
  },
  {
    title: 'Salvation',
    description:
      "We believe salvation is a gift of God's grace received through faith in Jesus Christ alone.",
  },
  {
    title: 'The Church',
    description:
      'We believe the Church is the body of Christ, called to worship, fellowship, discipleship, and mission.',
  },
];

// ── Church History Timeline ───────────────────────────────────
export const TIMELINE = [
  {
    year: '1985',
    title: 'Church Founded',
    description:
      'Bethesda AG Church was founded as a small house fellowship in Rajajinagar with just 12 members.',
  },
  {
    year: '1992',
    title: 'First Building',
    description:
      'The congregation moved into its first dedicated worship space, marking a new chapter of growth.',
  },
  {
    year: '2001',
    title: 'Multilingual Ministry',
    description:
      'Services expanded to include Kannada, Tamil, and English, welcoming the diverse community of Bangalore.',
  },
  {
    year: '2010',
    title: 'Youth Revolution',
    description:
      'The youth ministry launched with a vision to raise the next generation of leaders for Christ.',
  },
  {
    year: '2018',
    title: 'Community Outreach',
    description:
      'Major community outreach programs began, serving thousands in the local community annually.',
  },
  {
    year: '2024',
    title: 'Digital Ministry',
    description:
      'Online services and digital ministry platforms launched, reaching people beyond geographical boundaries.',
  },
  {
    year: '2026',
    title: 'Building the Future',
    description: 'Continuing to grow, serve, and transform lives for the glory of God.',
  },
];

// ── Values ────────────────────────────────────────────────────
export const VALUES = [
  {
    title: 'Worship',
    description: 'We exist to glorify God through passionate, Spirit-led worship.',
  },
  {
    title: 'Community',
    description: 'We are committed to authentic relationships and genuine fellowship.',
  },
  {
    title: 'Discipleship',
    description: 'We invest in spiritual growth through biblical teaching and mentoring.',
  },
  {
    title: 'Service',
    description: 'We serve others with humility, reflecting the heart of Jesus.',
  },
  {
    title: 'Mission',
    description: 'We are passionate about sharing the Gospel locally and globally.',
  },
  {
    title: 'Generosity',
    description: 'We live openhanded lives, giving freely of our time, talents, and resources.',
  },
];
