export const BLOG_CATEGORIES = [
  'All',
  'Tank Journals',
  'Plant Care Guides',
  'Newsletter',
  'Q&A & Algae Help',
  'Aquascaping Showcases',
  'Lotus & Pond Care',
  'Regional & NRI Guide',
];

export const PIN_BOARDS = [
  'All Pins',
  'Nature Scape',
  'Iwagumi Rock',
  'Bowl Lotus',
  'Shrimp Nano',
  'Dutch Stems',
];

export const MARKET_CATEGORIES = [
  'All Listings',
  'Live Plant Bundles',
  'Personal Aquascape Investment',
  'Shrimp & Cleanup Crew',
  'Hardscape & Lotus',
];

export const REPO_URL = 'https://github.com/Bakulesh1Codes108/Blogina';

export const VIRAL_REEL_HASHTAGS = [
  '#AquascapingIndia',
  '#PlantedTank',
  '#NoCO2Aquascape',
  '#MoonStarAqua',
  '#BowlLotus',
  '#ShrimpTank',
  '#AquariumReels',
  '#MumbaiAquascaping',
];

export const COMMENT_EMOJIS = [
  '🌿', '🪷', '🦐', '🐠', '💧', '🫧', '🔥', '❤️', '👏', '😍', '🙌', '🤯', '🧪', '🪨', '✨', '🌱',
];

export const AQUA_GIFS = [
  {
    id: 'gif-pearling',
    label: 'O₂ Pearling!',
    emoji: '🫧',
    sub: 'Plants breathing magic',
    gradient: 'from-[#065F46] via-[#0D9488] to-[#0284C7]',
    anim: 'animate-bounce',
  },
  {
    id: 'gif-shrimp-party',
    label: 'Shrimp Party',
    emoji: '🦐',
    sub: 'Happy colony vibes',
    gradient: 'from-[#991B1B] via-[#EA580C] to-[#F59E0B]',
    anim: 'animate-pulse',
  },
  {
    id: 'gif-lotus-bloom',
    label: 'Lotus Bloom',
    emoji: '🪷',
    sub: 'Morning balcony bloom',
    gradient: 'from-[#831843] via-[#DB2777] to-[#0D9488]',
    anim: 'animate-pulse',
  },
  {
    id: 'gif-mind-blown',
    label: 'Scape Goals!',
    emoji: '🤯',
    sub: 'Unreal hardscape',
    gradient: 'from-[#1E1B4B] via-[#0284C7] to-[#10B981]',
    anim: 'animate-bounce',
  },
  {
    id: 'gif-algae-gone',
    label: 'Algae Cleared',
    emoji: '✨',
    sub: 'Crystal clear water',
    gradient: 'from-[#0F766E] via-[#10B981] to-[#38BDF8]',
    anim: 'animate-pulse',
  },
  {
    id: 'gif-gg-clap',
    label: 'Pure Art!',
    emoji: '👏',
    sub: '10/10 aquascape',
    gradient: 'from-[#0B3B2E] via-[#059669] to-[#0369A1]',
    anim: 'animate-bounce',
  },
];

export const SEED_SUGGESTIONS = [
  {
    id: 'sug-1',
    type: 'Feature Idea',
    title: 'Weekly Aquarium Photo Contest with Store Discount Coupons',
    details: 'Top voted single reel or pin every Sunday wins a ₹150 plant voucher on MoonStar Cart Aqua.',
    author: 'Siddharth Deshmukh',
    votes: 14,
    status: 'Planned',
    createdAt: '2026-12-04T10:00:00Z',
  },
  {
    id: 'sug-2',
    type: 'Aquascape Topic',
    title: 'Monsoon Water TDS & Chlorine Changes Across Indian Cities',
    details: 'Guide comparing Mumbai, Pune, Bengaluru, and Delhi tap water TDS swings for shrimp keepers.',
    author: 'Kavya Menon',
    votes: 9,
    status: 'Open',
    createdAt: '2026-12-05T14:30:00Z',
  },
];

export const SEED_PERSONAS = [
  {
    handle: 'moonstaraqua',
    name: 'MoonStar Nursery Hub',
    city: 'Dahisar East, Mumbai',
    avatarEmoji: '🪷',
    badge: 'Verified Nursery · Substack Host',
    specialty: 'Low-Tech Plants, Bowl Lotus & PAN-India Dispatch',
    bio: 'Official MoonStar Cart Aqua nursery team & weekly Aquascape Dispatch newsletter. Helping Indian & NRI hobbyists build thriving zero-CO₂ planted tanks.',
    followers: 1480,
    attentionScore: 98,
    salesCount: 412,
    rating: 4.9,
    reviewCount: 142,
    newsletterTitle: 'The Weekly Lotus & Leaf Dispatch',
    newsletterFreq: 'Every Sunday · 1,480 subscribers',
    whatsapp: '919619001470',
    verified: true,
    reviews: [
      { id: 'r1', buyer: 'Arjun M.', city: 'Pune', rating: 5, item: 'Anubias + Cryptocoryne Low-Tech Pack', text: 'Zero melt, lush roots even after 2-day courier!' },
      { id: 'r2', buyer: 'Fatima K.', city: 'Dubai (Gift to Mumbai)', rating: 5, item: 'Pre-sprouted Bowl Lotus Trio', text: 'Delivered same day in Mumbai via Porter—bloomed in 4 weeks!' },
    ],
  },
  {
    handle: 'siddharthscapes',
    name: 'Siddharth Deshmukh',
    city: 'Pune, Maharashtra',
    avatarEmoji: '🪵',
    badge: 'Top Tank Journalist',
    specialty: 'No-CO₂ Driftwood Islands & Rasbora Tanks',
    bio: 'IT architect by day, nature aquascaper by night. Documenting 90-day low-tech tank evolutions and selling excess trimmed moss & epiphytes.',
    followers: 620,
    attentionScore: 91,
    salesCount: 68,
    rating: 4.9,
    reviewCount: 29,
    newsletterTitle: 'Calm Low-Tech Tank Notes',
    newsletterFreq: 'Bi-weekly · 620 subscribers',
    whatsapp: '919619001470',
    verified: true,
    reviews: [
      { id: 'r3', buyer: 'Nikhil R.', city: 'Nashik', rating: 5, item: 'Christmas Moss & Driftwood Starter', text: 'Clean algae-free moss, fast guidance on lighting hours.' },
    ],
  },
  {
    handle: 'kavyashrimps',
    name: 'Kavya Menon',
    city: 'Bengaluru, Karnataka',
    avatarEmoji: '🦐',
    badge: 'Nano Breeder & Mentor',
    specialty: 'Neocaridina Shrimps, Botanicals & Nano Cubes',
    bio: 'Breeding high-grade Red Cherry & Blue Dream shrimps in Bengaluru tap water. Selling cycled starter packs + personal cube consultations.',
    followers: 890,
    attentionScore: 94,
    salesCount: 119,
    rating: 4.8,
    reviewCount: 54,
    newsletterTitle: 'Shrimp & Botanicals Weekly',
    newsletterFreq: 'Weekly · 890 subscribers',
    whatsapp: '919619001470',
    verified: true,
    reviews: [
      { id: 'r4', buyer: 'Devika S.', city: 'Chennai', rating: 5, item: '10+2 Red Cherry Shrimp Colony Pack', text: 'All 12 arrived active with a moss clipping in the breather bag!' },
    ],
  },
  {
    handle: 'vikramalgae',
    name: 'Vikramaditya Rao',
    city: 'Hyderabad, Telangana',
    avatarEmoji: '🧪',
    badge: 'Query Solver · Algae Specialist',
    specialty: 'Water Chemistry, Diatom Reset & Root Tabs',
    bio: 'Solving beginner algae & melting plant queries across Indian water TDS profiles. Offering curated cleanup bundles and 1-on-1 tank audits.',
    followers: 510,
    attentionScore: 86,
    salesCount: 47,
    rating: 4.8,
    reviewCount: 21,
    newsletterTitle: 'Algae-Free Science',
    newsletterFreq: 'Monthly · 510 subscribers',
    whatsapp: '919619001470',
    verified: true,
    reviews: [
      { id: 'r5', buyer: 'Sameer P.', city: 'Surat', rating: 5, item: 'Algae Reset Cleanup Crew + Floaters', text: 'Hair algae vanished in 9 days after following Vikram’s blog + crew!' },
    ],
  },
];

export const SEED_POSTS = [
  {
    id: 'seed-1',
    slug: 'low-tech-aquarium-plants-indian-summers-no-co2',
    format: 'Substack Issue #14',
    title: 'Top 8 Hardy Low-Tech Aquarium Plants for Indian Homes (Zero CO₂ Required)',
    excerpt:
      'Beginner-friendly aquatic plants from our Dahisar East Mumbai nursery that thrive in warm Indian tap water (24–30°C) without pressurized CO₂.',
    content: `Keeping a lush green planted aquarium in Mumbai, Delhi, Bengaluru, or Chennai does not require expensive CO₂ cylinders or chillers.

### 1. Anubias Nana & Anubias Barteri
Tie gently onto driftwood or lava/basalt rock using cotton thread or plant-safe super glue gel. Keep the green rhizome above substrate—burying it causes rot. Slow-growing, algae-resistant, and nearly indestructible in 25–30°C Indian summers.

### 2. Cryptocoryne Wendtii (Green & Bronze)
A classic rosette plant that thrives in low-to-medium LED lighting. Note: Crypts sometimes "melt" a few leaves during the first 10 days as they adapt to your local water TDS—do not pull them out! Fresh submerged leaves sprout from the healthy crown.

### 3. Amazon Sword & Red Root Floaters
Floating plants pull excess nitrates straight from the water column, starving hair algae while shading shy Rasboras and dwarf Red Cherry Shrimps.

### Quick Water Routine for Indian Tap Water
• Always add dechlorinator before refilling evaporated water.
• Start with a 6-hour LED photoperiod before scaling to 8 hours.
• Do 25–30% weekly water changes during the first 4 weeks.`,
    category: 'Newsletter',
    tags: ['low-tech', 'no-co2', 'anubias', 'beginners', 'indian-tap-water'],
    queryTopics: ['yellow leaves', 'no co2', 'beginner plants', 'indian summer', 'melting'],
    regionFocus: 'PAN India',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    authorCity: 'Dahisar East, Mumbai',
    authorBadge: 'Verified Nursery · Substack Host',
    tankSpecs: {
      size: 'Any 30–90cm Tank',
      lighting: 'Low–Medium LED (6–7 hrs)',
      co2: 'None Required',
      substrate: 'Inert Sand / Aquasoil',
    },
    coverGradient: 'from-[#0B3B2E] via-[#0D5C46] to-[#0284C7]',
    coverEmoji: '🌿',
    coverImage: './media/aquascape-poster.jpg',
    readTime: '4 min read',
    likes: 86,
    featured: true,
    createdAt: '2026-12-02T09:30:00Z',
    recommendedPlants: ['Anubias', 'Cryptocoryne', 'Lotus', 'Floaters'],
    comments: [
      {
        id: 'c-101',
        author: 'Rohan Kulkarni',
        city: 'Pune',
        text: 'Anubias Nana Petite + Crypt Wendtii Bronze worked great in my 1.5ft Pune tap water tank even at 29°C!',
        createdAt: '2026-12-03T14:15:00Z',
      },
    ],
  },
  {
    id: 'seed-2',
    slug: '2-foot-no-co2-driftwood-anubias-90-day-journal',
    format: 'Medium Story',
    title: '2-Foot No-CO₂ Driftwood & Anubias Island Scape — 90-Day Community Journal',
    excerpt:
      'How I built a calm low-maintenance nature aquarium in Pune using river sand, driftwood, Anubias, Java Moss, and 12 Red Cherry Shrimps.',
    content: `I wanted an aquarium I could enjoy after work without tinkering with CO₂ regulators or daily high-tech dosing.

### Tank Setup & Hardscape
• Tank: 60×30×30 cm (54 Liters) clear glass
• Hardscape: 2 branching driftwood pieces + dark basalt river stones
• Substrate: Washed river sand cap over a thin 1.5 cm base of aquasoil in the back island
• Filter: Quiet hang-on-back filter with sponge pre-filter (shrimp-safe!)

### 90-Day Milestones
• **Day 1–14:** Minor biofilm haze on new driftwood (totally normal!). Added 3 Nerite snails and 6 Amano shrimps on Day 14 after ammonia hit 0.
• **Day 30:** Moss filled out nicely with just 2 squirts of All-in-One Liquid Fertilizer per week.
• **Day 90:** First berried shrimp mama spotted under the Anubias leaves!`,
    category: 'Tank Journals',
    tags: ['tank-journal', '60cm', 'driftwood', 'shrimp-tank', 'low-maintenance'],
    queryTopics: ['white fuzz', 'biofilm', 'driftwood', 'shrimp safe', '60cm'],
    regionFocus: 'Pune, Maharashtra',
    authorHandle: 'siddharthscapes',
    author: 'Siddharth Deshmukh',
    authorCity: 'Pune',
    authorBadge: 'Top Tank Journalist',
    tankSpecs: {
      size: '60cm (54L)',
      lighting: '18W WRGB LED (7 hrs)',
      co2: 'No CO₂',
      substrate: 'River Sand + Island Soil',
    },
    coverGradient: 'from-[#064E3B] via-[#0F766E] to-[#0369A1]',
    coverEmoji: '🪵',
    readTime: '5 min read',
    likes: 64,
    featured: true,
    createdAt: '2026-12-03T17:45:00Z',
    recommendedPlants: ['Anubias', 'Java Moss', 'Vallisneria', 'Shrimp'],
    comments: [
      {
        id: 'c-201',
        author: 'Ananya Verma',
        city: 'Bengaluru',
        text: 'Adding the sponge pre-filter before shrimps saved so many baby shrimplets in my HOB too!',
        createdAt: '2026-12-04T09:20:00Z',
      },
    ],
  },
  {
    id: 'seed-3',
    slug: 'natural-hair-algae-diatom-reset-amano-nerites',
    format: 'Query Solver Guide',
    title: 'Green Hair Algae & Brown Diatoms in Week 3? A Calm 10-Day Natural Reset',
    excerpt:
      'Skip harsh algaecides! Balance light duration, manual toothbrush twirling, floaters, and an Amano + Nerite cleanup crew.',
    content: `Almost every new planted tank hits a messy "ugly phase" between Week 2 and Week 5—brown diatoms on glass or wispy green hair algae on moss.

### Day 1: Cut Light & Remove Mechanically
1. Drop LED lighting from 9+ hours down to **6 hours max** per day.
2. Twirl out long hair algae strands using a clean rough-bristle toothbrush and siphon loose debris during a 35% water change.

### Day 3–10: Nutrient Uptake & Cleanup Crew
• Add **Red Root Floaters** to soak up excess dissolved nitrogen.
• Introduce **Amano Shrimps** + **Zebra Nerite Snails** to polish rocks and glass naturally without touching healthy plants.`,
    category: 'Q&A & Algae Help',
    tags: ['algae-control', 'hair-algae', 'diatoms', 'amano-shrimp', 'nerite-snail'],
    queryTopics: ['algae', 'hair algae', 'brown glass', 'diatoms', 'cloudy water'],
    regionFocus: 'PAN India',
    authorHandle: 'vikramalgae',
    author: 'Vikramaditya Rao',
    authorCity: 'Hyderabad',
    authorBadge: 'Query Solver · Algae Specialist',
    tankSpecs: {
      size: 'All Planted Tanks',
      lighting: 'Reset to 6 hrs/day',
      co2: 'Low / High Tech',
      substrate: 'All Substrates',
    },
    coverGradient: 'from-[#14532D] via-[#0D5C46] to-[#0E7490]',
    coverEmoji: '🧪',
    readTime: '3 min read',
    likes: 71,
    featured: false,
    createdAt: '2026-12-04T12:00:00Z',
    recommendedPlants: ['Shrimp', 'Snail', 'Floaters'],
    comments: [],
  },
  {
    id: 'seed-4',
    slug: 'miniature-bowl-lotus-growing-guide-balcony-india',
    format: 'Step-by-Step Guide',
    title: 'How to Grow Blooming Miniature Bowl Lotus on an Indian Balcony',
    excerpt:
      'Step-by-step sunlight, clayey soil prep, and fertilizer schedule to make pre-sprouted bowl lotus tubers bloom inside ceramic balcony bowls.',
    content: `Bowl lotus tubers love warm sunshine and calm standing water, making Mumbai and Indian balconies ideal.

### Step 1: Choose the Right Bowl & Clayey Loam
Pick a wide glazed ceramic bowl (14–18 inches wide). Fill the bottom 3–4 inches with clean garden loam or river clay—never fluffy cocopeat that floats and rots the tuber.

### Step 2: Tuck the Tuber & Sunlight
Lay the pre-sprouted tuber along the rim with the fragile green tip pointing up into 2 inches of shallow water. Give 5–6 hours of direct morning sun and add 2 guppies after water clears for natural mosquito control.`,
    category: 'Lotus & Pond Care',
    tags: ['bowl-lotus', 'balcony-pond', 'lotus-tuber', 'mumbai'],
    queryTopics: ['lotus not blooming', 'lotus soil', 'cocopeat', 'balcony lotus'],
    regionFocus: 'All India & Tropical Balconies',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    authorCity: 'Dahisar East, Mumbai',
    authorBadge: 'Verified Nursery · Substack Host',
    tankSpecs: {
      size: '14–18 inch Bowl',
      lighting: '5–6 hrs Direct Sun',
      co2: 'Outdoor Balcony',
      substrate: 'Clean Clayey Loam',
    },
    coverGradient: 'from-[#831843] via-[#BE185D] to-[#0D5C46]',
    coverEmoji: '🪷',
    readTime: '4 min read',
    likes: 92,
    featured: true,
    createdAt: '2026-12-05T08:10:00Z',
    recommendedPlants: ['Lotus', 'Fertilizer', 'Combo'],
    comments: [],
  },
  {
    id: 'seed-5',
    slug: 'nano-shrimp-paradise-moss-wall-botanicals',
    format: 'Showcase + Tips',
    title: '1-Foot Nano Shrimp Cube: Indian Almond Leaves, Cholla Wood & Moss Canopy',
    excerpt:
      'Creating a humic-rich blackwater-tinted sanctuary for Neocaridina Red Cherry & Blue Dream shrimps on a study desk.',
    content: `A 30cm nano cube on a study desk takes just 10 minutes a week to maintain when built around botanicals and epiphytes.

### Botanicals That Shrimps Love
Boil 1 Indian Almond Leaf (Catappa) and 1 Alder Cone for 5 minutes before dropping them in. As they soften over 48 hours, beneficial biofilm coats the surface—pure superfood for baby shrimplets!

### Drip Acclimation Saves Colonies
Always drip-acclimate new shrimps over 45–60 minutes before releasing them into your nano cube.`,
    category: 'Aquascaping Showcases',
    tags: ['nano-cube', 'neocaridina', 'botanicals', 'moss', 'shrimp'],
    queryTopics: ['shrimp dying', 'molting', 'acclimation', 'nano cube', 'almond leaf'],
    regionFocus: 'Bengaluru & Mumbai',
    authorHandle: 'kavyashrimps',
    author: 'Kavya Menon',
    authorCity: 'Bengaluru',
    authorBadge: 'Nano Breeder & Mentor',
    tankSpecs: {
      size: '30cm Cube (27L)',
      lighting: '10W Clip LED',
      co2: 'None',
      substrate: 'Dark Inert Gravel',
    },
    coverGradient: 'from-[#0F172A] via-[#065F46] to-[#0284C7]',
    coverEmoji: '💎',
    readTime: '3 min read',
    likes: 53,
    featured: false,
    createdAt: '2026-12-05T16:30:00Z',
    recommendedPlants: ['Moss', 'Anubias', 'Shrimp', 'Botanicals'],
    comments: [],
  },
];

export const SEED_REELS = [
  {
    id: 'reel-1',
    title: '60cm Emerald Jungle — Zero CO₂ Morning Pearling!',
    caption: 'Look at those oxygen bubbles rising off Anubias & Pearlweed with just a 7-hour WRGB timer.',
    duration: '0:24',
    audioTag: 'Ambient Water & Bubbles',
    sceneTheme: 'emerald',
    speciesTags: ['Anubias Nana', 'Red Root Floaters', 'Harlequin Rasbora'],
    fbInstaHashtags: ['#AquascapingIndia', '#PlantedTank', '#NoCO2Aquascape', '#MoonStarAqua'],
    fbReelUrl: 'https://www.facebook.com/reel/',
    igReelUrl: 'https://www.instagram.com/reels/',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    city: 'Mumbai',
    views: '14.2K',
    likes: 428,
    linkedProductTitle: 'Low-Tech 60cm Starter Plant Pack (12 Pots)',
    linkedPrice: 799,
    posterImage: './media/aquascape-poster.jpg',
  },
  {
    id: 'reel-2',
    title: 'Shrimp Feast on Boiled Catappa Leaf & Cholla Wood',
    caption: '30 Red Cherry Shrimps grazing natural biofilm inside a 1ft Bengaluru desktop cube.',
    duration: '0:18',
    audioTag: 'Lo-fi Aquascape Beats',
    sceneTheme: 'ruby',
    speciesTags: ['Red Cherry Shrimp', 'Christmas Moss', 'Indian Almond Leaf'],
    fbInstaHashtags: ['#ShrimpTank', '#AquariumReels', '#AquascapingIndia', '#NanoCube'],
    fbReelUrl: '',
    igReelUrl: 'https://www.instagram.com/reels/',
    authorHandle: 'kavyashrimps',
    author: 'Kavya Menon',
    city: 'Bengaluru',
    views: '9.8K',
    likes: 319,
    linkedProductTitle: '10+2 High-Grade Red Cherry Shrimp + Moss Bundle',
    linkedPrice: 649,
    posterImage: '',
  },
  {
    id: 'reel-3',
    title: 'Balcony Miniature Lotus Opening at 7:15 AM',
    caption: 'Day 38 from pre-sprouted tuber in clean garden clay—zero cocopeat, 5 hours morning sun!',
    duration: '0:31',
    audioTag: 'Morning Balcony Breeze',
    sceneTheme: 'lotus',
    speciesTags: ['Bowl Lotus Tuber', 'Medaka Rice Fish', 'Clay Loam'],
    fbInstaHashtags: ['#BowlLotus', '#MumbaiAquascaping', '#MoonStarAqua', '#BalconyGarden'],
    fbReelUrl: 'https://www.facebook.com/reel/',
    igReelUrl: '',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    city: 'Dahisar East',
    views: '18.5K',
    likes: 612,
    linkedProductTitle: 'Pre-Sprouted Bowl Lotus Trio + Bloom Tabs',
    linkedPrice: 549,
    posterImage: '',
  },
  {
    id: 'reel-4',
    title: 'Watch Amano Shrimps Wipe Out Hair Algae in 48 Hours',
    caption: 'Before & after timelapse after dropping light to 6 hours and adding 5 Amanos.',
    duration: '0:21',
    audioTag: 'Original Timelapse Audio',
    sceneTheme: 'ocean',
    speciesTags: ['Amano Shrimp', 'Nerite Snail', 'Java Fern'],
    fbInstaHashtags: ['#PlantedTank', '#AquariumReels', '#AlgaeControl', '#AquascapingIndia'],
    fbReelUrl: '',
    igReelUrl: '',
    authorHandle: 'vikramalgae',
    author: 'Vikramaditya Rao',
    city: 'Hyderabad',
    views: '11.4K',
    likes: 287,
    linkedProductTitle: 'Algae Reset Cleanup Crew (3 Amanos + 2 Nerites)',
    linkedPrice: 499,
    posterImage: '',
  },
];

export const SEED_PINS = [
  {
    id: 'pin-1',
    title: 'Misty Driftwood Triangle Layout (No CO₂)',
    board: 'Nature Scape',
    aspect: 'tall',
    gradient: 'from-[#064E3B] via-[#0F766E] to-[#0284C7]',
    emoji: '🪵',
    image: './media/aquascape-poster.jpg',
    authorHandle: 'siddharthscapes',
    author: 'Siddharth Deshmukh',
    saves: 194,
    specs: '60cm · Anubias + Moss · River Sand',
  },
  {
    id: 'pin-2',
    title: 'Golden-Ratio 3-Stone Seiryu Iwagumi',
    board: 'Iwagumi Rock',
    aspect: 'square',
    gradient: 'from-[#1E293B] via-[#334155] to-[#0EA5E9]',
    emoji: '🪨',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    saves: 148,
    specs: '45cm · Monte Carlo / Hairgrass',
  },
  {
    id: 'pin-3',
    title: 'Glazed Ceramic Balcony Lotus Bowl + Guppies',
    board: 'Bowl Lotus',
    aspect: 'tall',
    gradient: 'from-[#9D174D] via-[#DB2777] to-[#059669]',
    emoji: '🪷',
    authorHandle: 'moonstaraqua',
    author: 'MoonStar Nursery Hub',
    saves: 261,
    specs: '16-inch Bowl · 5h Sun · Clay Loam',
  },
  {
    id: 'pin-4',
    title: 'Blackwater Botanical Shrimp Cube',
    board: 'Shrimp Nano',
    aspect: 'medium',
    gradient: 'from-[#451A03] via-[#78350F] to-[#065F46]',
    emoji: '🦐',
    authorHandle: 'kavyashrimps',
    author: 'Kavya Menon',
    saves: 173,
    specs: '30cm Cube · Catappa + Blue Dreams',
  },
  {
    id: 'pin-5',
    title: 'Rotala Blood Red & Ludwigia Sunset Street',
    board: 'Dutch Stems',
    aspect: 'tall',
    gradient: 'from-[#7F1D1D] via-[#DC2626] to-[#047857]',
    emoji: '🌺',
    authorHandle: 'vikramalgae',
    author: 'Vikramaditya Rao',
    saves: 129,
    specs: '90cm · High WRGB + Iron Micros',
  },
  {
    id: 'pin-6',
    title: 'Epiphyte Lava Rock Cave for Betta & Shrimps',
    board: 'Nature Scape',
    aspect: 'square',
    gradient: 'from-[#0B3B2E] via-[#047857] to-[#0369A1]',
    emoji: '🌿',
    authorHandle: 'siddharthscapes',
    author: 'Siddharth Deshmukh',
    saves: 112,
    specs: '35cm · Bucephalandra + Java Fern',
  },
];

export const SEED_MARKET_LISTINGS = [
  {
    id: 'mkt-1',
    title: 'Low-Tech 60cm Complete Live Plant Bundle (12 Nursery Pots)',
    category: 'Live Plant Bundles',
    price: 799,
    originalPrice: 1050,
    city: 'Mumbai · PAN India Air',
    badge: 'Best Seller · Live Guarantee',
    description:
      'Includes Anubias Nana, Cryptocoryne Wendtii, Java Fern, Vallisneria, and Red Root Floaters—grown submerged in Indian tap water.',
    sellerHandle: 'moonstaraqua',
    sellerName: 'MoonStar Nursery Hub',
    sellerRating: 4.9,
    sellerSales: 412,
    emoji: '🌿',
    image: './media/aquascape-poster.jpg',
    investmentNote: 'Instant 1-click tank makeover — saves ₹251 vs individual pots',
    reviews: [
      { id: 'mr-1', buyer: 'Karan V.', rating: 5, text: 'Packed in wet newspaper + breather bags. Zero yellowing!' },
    ],
  },
  {
    id: 'mkt-2',
    title: 'Turnkey 45cm Rimless Nature Aquascape Investment Build (Custom Commission)',
    category: 'Personal Aquascape Investment',
    price: 4999,
    originalPrice: 6200,
    city: 'Mumbai / Pune / Bengaluru',
    badge: 'Creator Scape Investment',
    description:
      'Hand-glued driftwood & basalt island hardscape pre-cycled with Anubias, Bucephalandra & Christmas Moss. Built to order with 30-day WhatsApp care mentorship.',
    sellerHandle: 'siddharthscapes',
    sellerName: 'Siddharth Deshmukh',
    sellerRating: 4.9,
    sellerSales: 68,
    emoji: '🪵',
    investmentNote: 'Appreciating living centerpiece — includes 2 follow-up trim & fert consults',
    reviews: [
      { id: 'mr-2', buyer: 'Rhea T.', rating: 5, text: 'Siddharth dry-fitted 3 driftwood layouts on video call before shipping!' },
    ],
  },
  {
    id: 'mkt-3',
    title: '10+2 High-Grade Red Cherry Shrimp Colony + Cycled Moss Ball',
    category: 'Shrimp & Cleanup Crew',
    price: 649,
    originalPrice: 820,
    city: 'Bengaluru · Express Air',
    badge: 'Breeder Direct',
    description:
      'Home-bred hardy Neocaridina Davidi acclimated to 180–260 TDS Indian tap water. Ships with live java moss clipping & acclimation guide.',
    sellerHandle: 'kavyashrimps',
    sellerName: 'Kavya Menon',
    sellerRating: 4.8,
    sellerSales: 119,
    emoji: '🦐',
    investmentNote: 'Self-breeding colony multiplies within 60 days in planted cubes',
    reviews: [
      { id: 'mr-3', buyer: 'Devika S.', rating: 5, text: 'Deep cherry red females, 2 were already saddled!' },
    ],
  },
  {
    id: 'mkt-4',
    title: 'Pre-Sprouted Miniature Bowl Lotus Trio + 6 Bloom Fertilizer Tabs',
    category: 'Hardscape & Lotus',
    price: 549,
    originalPrice: 750,
    city: 'Mumbai · PAN India',
    badge: 'Balcony Favorite',
    description:
      'Three distinct miniature lotus cultivars (Pink Cloud, Snow White, Ruby Drop) with active green shoots + slow-release mud tabs.',
    sellerHandle: 'moonstaraqua',
    sellerName: 'MoonStar Nursery Hub',
    sellerRating: 4.9,
    sellerSales: 412,
    emoji: '🪷',
    investmentNote: 'Multiplies new tubers every monsoon season — share or resell runners!',
    reviews: [],
  },
  {
    id: 'mkt-5',
    title: 'Algae Reset Cleanup Crew + 1-on-1 Water Audit (3 Amanos + 2 Nerites)',
    category: 'Shrimp & Cleanup Crew',
    price: 499,
    originalPrice: 650,
    city: 'Hyderabad · Express',
    badge: 'Query Solver Bundle',
    description:
      'Targeted algae-control pack paired with a personalized 7-day lighting & fertilizer schedule tailored to your tank photos.',
    sellerHandle: 'vikramalgae',
    sellerName: 'Vikramaditya Rao',
    sellerRating: 4.8,
    sellerSales: 47,
    emoji: '🧪',
    investmentNote: 'Solves hair algae & diatoms naturally without harsh chemicals',
    reviews: [],
  },
];
