export const BLOG_CATEGORIES = [
  'All',
  'Tank Journals',
  'Plant Care Guides',
  'Aquascaping Showcases',
  'Lotus & Pond Care',
  'Q&A & Algae Help',
  'Regional & NRI Guide',
];

export const SEED_POSTS = [
  {
    id: 'seed-1',
    slug: 'low-tech-aquarium-plants-indian-summers-no-co2',
    title: 'Top 8 Hardy Low-Tech Aquarium Plants for Indian Homes (Zero CO₂ Required)',
    excerpt:
      'Beginner-friendly aquatic plants from our Dahisar East Mumbai nursery that thrive in warm Indian tap water (24–30°C) without pressurized CO₂.',
    content: `Keeping a lush green planted aquarium in Mumbai, Delhi, Bengaluru, or Chennai does not require expensive pressurized CO₂ cylinders or chillers.

### 1. Anubias Nana & Anubias Barteri
Tie gently onto driftwood or lava/basalt rock using cotton thread or plant-safe super glue gel. Keep the green rhizome above substrate—burying it causes rot. Slow-growing, algae-resistant, and nearly indestructible in 25–30°C Indian summers.

### 2. Cryptocoryne Wendtii (Green & Bronze)
A classic rosette plant that thrives in low-to-medium LED lighting. Note: Crypts sometimes "melt" a few leaves during the first 10 days as they adapt to your local water TDS—do not pull them out! Fresh submerged leaves sprout from the healthy crown.

### 3. Amazon Sword (Echinodorus Bleheri)
Produces dramatic broad leaves in the background. Tuck one clean root tab 3 cm under the gravel near its base once every 45 days.

### 4. Red Root Floaters & Frogbit
Floating plants pull excess nitrates straight from the water column, starving hair algae while shading shy Rasboras and dwarf Red Cherry Shrimps.

### 5. Java Fern (Microsorum Pteropus) & Trident
Perfect epiphyte for driftwood forks; reproduces via tiny plantlets on older leaf tips.

### Quick Water Routine for Indian Tap Water
• Always add dechlorinator before refilling evaporated water.
• Start with a 6-hour LED photoperiod (use a simple ₹250 plug timer) before scaling to 8 hours.
• Do 25–30% weekly water changes during the first 4 weeks.`,
    category: 'Plant Care Guides',
    tags: ['low-tech', 'no-co2', 'anubias', 'beginners', 'indian-tap-water'],
    regionFocus: 'PAN India (Mumbai, Delhi, Bengaluru, Pune)',
    author: 'MoonStar Nursery Team',
    authorCity: 'Dahisar East, Mumbai',
    authorBadge: 'Official Nursery Guide',
    tankSpecs: {
      size: 'Any 30–90cm Tank',
      lighting: 'Low–Medium LED (6–7 hrs)',
      co2: 'None Required',
      substrate: 'Inert Sand / Aquasoil + Root Tabs',
    },
    coverGradient: 'from-[#0B3B2E] via-[#0D5C46] to-[#0284C7]',
    coverEmoji: '🌿',
    readTime: '4 min read',
    likes: 64,
    featured: true,
    createdAt: '2026-11-18T09:30:00Z',
    recommendedPlants: ['Anubias', 'Cryptocoryne', 'Lotus', 'Floaters'],
    comments: [
      {
        id: 'c-101',
        author: 'Rohan Kulkarni',
        city: 'Pune',
        text: 'Anubias Nana Petite + Crypt Wendtii Bronze worked great in my 1.5ft Pune tap water tank even at 29°C!',
        createdAt: '2026-11-20T14:15:00Z',
      },
      {
        id: 'c-102',
        author: 'Meera Nair',
        city: 'Kochi',
        text: 'Confirmed on Crypt melt—after 2 weeks of patience mine threw out 6 deep bronze leaves.',
        createdAt: '2026-11-25T11:00:00Z',
      },
    ],
  },
  {
    id: 'seed-2',
    slug: '2-foot-no-co2-driftwood-anubias-90-day-journal',
    title: '2-Foot No-CO₂ Driftwood & Anubias Island Scape — 90-Day Community Journal',
    excerpt:
      'How I built a calm low-maintenance nature aquarium in Pune using river sand, driftwood, Anubias, Java Moss, and 12 Red Cherry Shrimps.',
    content: `I wanted an aquarium I could enjoy after work without tinkering with CO₂ regulators or daily high-tech dosing.

### Tank Setup & Hardscape
• Tank: 60×30×30 cm (54 Liters) clear glass
• Hardscape: 2 branching driftwood pieces + dark basalt river stones
• Substrate: Washed river sand cap over a thin 1.5 cm base of aquasoil in the back island
• Filter: Quiet hang-on-back filter with sponge pre-filter (shrimp-safe!)

### Planting Map
• Foreground sand left open for Corydoras / feeding dish
• Midground rock crevices packed with **Anubias Nana**, **Bucephalandra**, and **Java Fern Windelov**
• Driftwood branches wrapped lightly with **Christmas Moss**
• Background corner anchored with **Vallisneria Spiralis** and **Hygrophila Polysperma**

### 90-Day Milestones
• **Day 1–14:** Minor biofilm haze on new driftwood (totally normal!). Added 3 Nerite snails and 6 Amano shrimps on Day 14 after ammonia hit 0.
• **Day 30:** Moss filled out nicely with just 2 squirts of All-in-One Liquid Fertilizer per week.
• **Day 60:** Added 12 Red Cherry Shrimps + 8 Harlequin Rasboras. Zero algae outbreaks thanks to Frogbit floating at the top.
• **Day 90:** First berried shrimp mama spotted under the Anubias leaves!`,
    category: 'Tank Journals',
    tags: ['tank-journal', '60cm', 'driftwood', 'shrimp-tank', 'low-maintenance'],
    regionFocus: 'Pune, Maharashtra',
    author: 'Siddharth Deshmukh',
    authorCity: 'Pune',
    authorBadge: 'Community Aquascaper',
    tankSpecs: {
      size: '60cm (54L)',
      lighting: '18W WRGB LED (7 hrs)',
      co2: 'No CO₂',
      substrate: 'River Sand + Island Soil',
    },
    coverGradient: 'from-[#064E3B] via-[#0F766E] to-[#0369A1]',
    coverEmoji: '🪵',
    readTime: '5 min read',
    likes: 49,
    featured: true,
    createdAt: '2026-11-22T17:45:00Z',
    recommendedPlants: ['Anubias', 'Java Moss', 'Vallisneria', 'Shrimp'],
    comments: [
      {
        id: 'c-201',
        author: 'Ananya Verma',
        city: 'Bengaluru',
        text: 'Adding the sponge pre-filter before shrimps saved so many baby shrimplets in my HOB too!',
        createdAt: '2026-11-24T09:20:00Z',
      },
    ],
  },
  {
    id: 'seed-3',
    slug: 'miniature-bowl-lotus-growing-guide-balcony-india',
    title: 'How to Grow Blooming Miniature Bowl Lotus on an Indian Balcony',
    excerpt:
      'Step-by-step sunlight, clayey soil prep, and fertilizer schedule to make pre-sprouted bowl lotus tubers bloom inside ceramic balcony bowls.',
    content: `Bowl lotus tubers love warm sunshine and calm standing water, making Mumbai and Indian balconies ideal for miniature lotus blooms.

### Step 1: Choose the Right Bowl
Pick a wide non-draining tub or glazed ceramic bowl (at least 14–18 inches wide and 8–10 inches deep). Avoid narrow tall vases because lotus runners need horizontal circular space.

### Step 2: Use Heavy Clayey Loam (Never Cocopeat!)
Fill the bottom 3–4 inches with clean garden loam or river-pond clay. Soak and stir out floating debris, then let mud settle overnight before planting. Never use fluffy cocopeat or compost potting mix—it floats, fouls the water, and rots the tuber.

### Step 3: Tuck the Tuber Gently
Lay the pre-sprouted tuber horizontally along the rim of the mud with the fragile growing green tip pointing slightly upward into shallow water (just 2 inches of water above soil at first). Never snap the growing tip!

### Step 4: Sunlight & Mosquito Control
• Give 5–6 hours of direct morning sunlight.
• Once standing water clears after 5–7 days, add 2–3 hardy guppies or medaka rice fish to keep mosquito larvae away naturally.
• Feed 1 slow-release lotus fertilizer tablet pushed gently into the mud once floating coin leaves appear.`,
    category: 'Lotus & Pond Care',
    tags: ['bowl-lotus', 'balcony-pond', 'lotus-tuber', 'mumbai'],
    regionFocus: 'All India & Tropical Balconies',
    author: 'MoonStar Nursery Team',
    authorCity: 'Dahisar East, Mumbai',
    authorBadge: 'Official Nursery Guide',
    tankSpecs: {
      size: '14–18 inch Ceramic Bowl',
      lighting: '5–6 hrs Direct Sun',
      co2: 'Outdoor / Balcony',
      substrate: 'Clean Clayey Garden Loam',
    },
    coverGradient: 'from-[#831843] via-[#BE185D] to-[#0D5C46]',
    coverEmoji: '🪷',
    readTime: '4 min read',
    likes: 73,
    featured: true,
    createdAt: '2026-11-26T08:10:00Z',
    recommendedPlants: ['Lotus', 'Fertilizer', 'Combo'],
    comments: [],
  },
  {
    id: 'seed-4',
    slug: 'natural-hair-algae-diatom-reset-amano-nerites',
    title: 'Green Hair Algae & Brown Diatoms in Week 3? A Calm 10-Day Natural Reset',
    excerpt:
      'Skip harsh algaecides! Balance light duration, manual toothbrush twirling, floaters, and an Amano + Nerite cleanup crew.',
    content: `Almost every new planted tank hits a messy "ugly phase" between Week 2 and Week 5—brown diatoms on glass or wispy green hair algae on moss. Here is the clean, plant-safe reset without dosing chemicals that burn delicate stems:

### Day 1: Cut Light & Remove Mechanically
1. Drop LED lighting from 9+ hours down to **6 hours max** per day.
2. Twirl out long hair algae strands using a clean rough-bristle toothbrush and siphon loose debris during a 35% water change.

### Day 3: Boost Nutrient Uptake & Flow
• Add fast-growing floaters (**Red Root Floaters** or **Salvinia**) to soak up excess dissolved nitrogen and dim harsh light hotspots.
• Check filter circulation—dead spots trap mulm and trigger staghorn algae.

### Day 5–10: Bring in the Cleanup Crew
• **Amano Shrimps** eagerly graze soft hair algae.
• **Zebra / Horned Nerite Snails** polish brown diatoms off rocks and glass without eating healthy plants (and they never overpopulate freshwater tanks!).`,
    category: 'Q&A & Algae Help',
    tags: ['algae-control', 'amano-shrimp', 'nerite-snail', 'troubleshooting'],
    regionFocus: 'PAN India',
    author: 'Vikramaditya Rao',
    authorCity: 'Hyderabad',
    authorBadge: 'Community Mentor',
    tankSpecs: {
      size: 'All Planted Tanks',
      lighting: 'Reset to 6 hrs/day',
      co2: 'Low / High Tech',
      substrate: 'All Substrates',
    },
    coverGradient: 'from-[#14532D] via-[#0D5C46] to-[#0E7490]',
    coverEmoji: '🦐',
    readTime: '3 min read',
    likes: 58,
    featured: false,
    createdAt: '2026-11-29T12:00:00Z',
    recommendedPlants: ['Shrimp', 'Snail', 'Floaters'],
    comments: [],
  },
  {
    id: 'seed-5',
    slug: 'nano-shrimp-paradise-moss-wall-botanicals',
    title: '1-Foot Nano Shrimp Cube: Indian Almond Leaves, Cholla Wood & Moss Canopy',
    excerpt:
      'Creating a humic-rich blackwater-tinted sanctuary for Neocaridina Red Cherry & Blue Dream shrimps on a study desk.',
    content: `A 30cm nano cube on a study desk takes just 10 minutes a week to maintain when built around botanicals and epiphytes.

### Botanicals That Shrimps Love
Boil 1 Indian Almond Leaf (Catappa) and 1 Alder Cone for 5 minutes before dropping them in. As they soften over 48 hours, beneficial biofilm coats the surface—pure superfood for baby shrimplets!

### Plant Selection for 30cm Cubes
• **Fissidens Fontanus / Java Moss** tied to cholla wood
• **Anubias Nana Petite** tucked between dragon stone cracks
• **Hydrocotyle Tripartita** trailing lightly over the stone ledge

### Key Water Tip
Avoid sudden cold water top-offs or copper-based fish meds. Drip-acclimate new shrimps over 45–60 minutes for 100% survival.`,
    category: 'Aquascaping Showcases',
    tags: ['nano-cube', 'neocaridina', 'botanicals', 'moss', 'shrimp'],
    regionFocus: 'Bengaluru & Mumbai',
    author: 'Kavya Menon',
    authorCity: 'Bengaluru',
    authorBadge: 'Shrimp Breeder',
    tankSpecs: {
      size: '30cm Cube (27L)',
      lighting: '10W Clip LED (6.5 hrs)',
      co2: 'None',
      substrate: 'Dark Inert Gravel',
    },
    coverGradient: 'from-[#0F172A] via-[#065F46] to-[#0284C7]',
    coverEmoji: '💎',
    readTime: '3 min read',
    likes: 41,
    featured: false,
    createdAt: '2026-12-01T16:30:00Z',
    recommendedPlants: ['Moss', 'Anubias', 'Shrimp', 'Botanicals'],
    comments: [],
  },
  {
    id: 'seed-6',
    slug: 'nri-guide-ordering-from-dubai-qatar-india-aquarium-compliance',
    title: 'Dubai, Abu Dhabi & Qatar NRIs: Ordering Aquascape Gifts for India & Export Compliance Guide',
    excerpt:
      'How Indian expats across UAE & Qatar order planted setups for family homes in India via WhatsApp/UPI, plus honest UAE MOCCAE & Qatar import rules.',
    content: `We regularly hear from aquascapers living in Dubai, Sharjah, Abu Dhabi, and Doha (Qatar)!

### 1. Gifting for Homes in India (100% Seamless)
Message us on WhatsApp (+91 9619001470) from your UAE or Qatar phone, select live plants, lotus tubers, or shrimp habitats for your family address in Mumbai or across India, and settle zero-fee via NRI UPI or direct invoice.

### 2. Cross-Border Dry Aquascaping Supplies
Ceramic shrimp shelters, stainless aquascaping tweezers/scissors, botanicals, and inert decor can be quoted for international courier on request.

### 3. Honest Regional Law Note for Live Plants & Fauna to UAE / Qatar
Importing live plants, soil, fishes, or shrimps directly into the UAE (MOCCAE) or Qatar (Agricultural Quarantine) legally requires official destination import permits and India PQIS Phytosanitary / Health certificates—regular courier parcels without permits are confiscated at customs.

Chat with us on WhatsApp (+91 9619001470) for honest shipping advice before ordering!`,
    category: 'Regional & NRI Guide',
    tags: ['dubai', 'uae', 'qatar', 'nri', 'phytosanitary', 'shipping'],
    regionFocus: 'UAE (Dubai), Qatar (Doha) & India NRIs',
    author: 'MoonStar Nursery Team',
    authorCity: 'Mumbai · GCC Desk',
    authorBadge: 'Official Guide',
    tankSpecs: {
      size: 'Mumbai & PAN India Gift Delivery',
      lighting: 'WhatsApp Video Preview',
      co2: '0% Gateway Fee',
      substrate: 'MOCCAE / PQIS Transparent',
    },
    coverGradient: 'from-[#0C4A6E] via-[#0369A1] to-[#0B3B2E]',
    coverEmoji: '🌍',
    readTime: '3 min read',
    likes: 37,
    featured: false,
    createdAt: '2026-12-03T10:15:00Z',
    recommendedPlants: ['Lotus', 'Combo', 'Tools'],
    comments: [],
  },
];
