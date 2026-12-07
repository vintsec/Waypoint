import { Place, VisitLog, Itinerary } from '../types';

export const SEED_PLACES: Place[] = [
  {
    id: 'dest-rajmachi',
    name: 'Rajmachi Fort (Shrivardhan & Manaranjan)',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'trek',
    difficulty: 'Moderate',
    duration: 'Full Day · 4h',
    microExploration: false,
    bestMonths: [5, 6, 7, 8, 9, 10, 11],
    seasonLabel: 'Monsoon (Jul–Sep)',
    lat: 18.8286,
    lng: 73.3951,
    posterBg: 'from-emerald-950 via-teal-950 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 612,
    tagline: 'Twin basalt hill forts overlooking the Ulhas river valley and Bor Ghat.',
    description: 'Twin basalt hill forts overlooking the Ulhas river valley and Bor Ghat, famed for emerald monsoon waterfalls, firefly nights, and ancient Maratha ramparts.',
    historicalNote: 'Historically guarded the Bhor Ghat trade route between Konkan ports and the Deccan plateau. Best approached via Kondhane Caves for steep forest steps or Udhewadi village for a gentler ridge walk.',
    monthlyRatings: [45, 40, 30, 22, 25, 72, 98, 100, 92, 65, 58, 52],
    reviews: [
      {
        id: 'rev-1',
        author: 'Aarav Rao',
        rating: 5.0,
        date: '2026-08-16',
        comment: 'Auto-detected from Kondhane trailhead photos. Dozens of seasonal waterfalls cascading right over the forest path!',
        tags: ['Monsoon Magic', 'Empty Trail', 'Steep Scrambles']
      }
    ]
  },
  {
    id: 'dest-csmvs',
    name: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'museum',
    difficulty: 'Accessible',
    duration: 'Half-Day · 2.5h',
    microExploration: true,
    bestMonths: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    seasonLabel: 'Year-Round',
    lat: 18.9269,
    lng: 72.8326,
    posterBg: 'from-amber-950 via-stone-900 to-[#14181C]',
    ratingAvg: 4.8,
    ratingCount: 540,
    tagline: 'Mumbai’s premier Indo-Saracenic heritage museum housing Indus Valley seals.',
    description: 'Mumbai’s premier Indo-Saracenic heritage museum housing Indus Valley seals, Chola bronzes, miniature paintings, and Himalayan art inside lush palm gardens.',
    historicalNote: 'Designed by George Wittet in 1922, its Golconda-inspired central dome and basalt-and-trachyte facade sit at the heart of Mumbai’s Victorian Gothic UNESCO ensemble.',
    monthlyRatings: [88, 86, 75, 65, 62, 74, 82, 84, 80, 86, 92, 95],
    reviews: [
      {
        id: 'rev-2',
        author: 'Aarav Rao',
        rating: 4.5,
        date: '2026-10-11',
        comment: 'Spent a quiet Sunday morning in the Miniature Painting and Sculpture galleries—the domed central rotunda is timeless.',
        tags: ['Architectural Marvel', 'Kid-Friendly', 'Moderate Crowd']
      }
    ]
  },
  {
    id: 'dest-bhaja',
    name: 'Bhaja & Karla Rock-Cut Caves',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'landmark',
    difficulty: 'Easy',
    duration: 'Half-Day · 2h',
    microExploration: true,
    bestMonths: [5, 6, 7, 8, 9, 10, 11, 0, 1],
    seasonLabel: 'Monsoon (Jul–Sep)',
    lat: 18.7289,
    lng: 73.4813,
    posterBg: 'from-amber-950 via-emerald-950 to-[#14181C]',
    ratingAvg: 4.7,
    ratingCount: 418,
    tagline: '22 Hinayana Buddhist rock-cut caves carved into Sahyadri cliffs.',
    description: '22 Hinayana Buddhist rock-cut caves carved into Sahyadri cliffs with acoustic wooden-ribbed Chaitya arches and a seasonal monsoon waterfall cascading beside the courtyard.',
    historicalNote: 'Carved along the ancient Satavahana trade highway connecting the Arabian Sea to the Deccan; features rare early stone reliefs of Surya and Indra.',
    monthlyRatings: [68, 65, 45, 30, 32, 78, 95, 96, 88, 76, 74, 72],
    reviews: []
  },
  {
    id: 'dest-harishchandragad',
    name: 'Harishchandragad & Konkankada',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'trek',
    difficulty: 'Strenuous',
    duration: '2 Days · 6h',
    microExploration: false,
    bestMonths: [9, 10, 11, 0, 1],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 19.3863,
    lng: 73.7766,
    posterBg: 'from-emerald-950 via-slate-900 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 495,
    tagline: 'A legendary 6th-century hill fort crowned by Konkankada cliff.',
    description: 'A legendary 6th-century hill fort crowned by Konkankada—a concave semicircular cliff plunging over 1,000 meters into the Konkan plains—and the subterranean Kedareshwar cave.',
    historicalNote: 'The Kedareshwar cave temple houses a 5-foot Shiva Lingam surrounded by waist-deep ice-cold water; only one of its four original pillars remains standing.',
    monthlyRatings: [92, 85, 55, 35, 30, 60, 78, 82, 85, 94, 100, 98],
    reviews: []
  },
  {
    id: 'dest-bhau-daji',
    name: 'Dr. Bhau Daji Lad Mumbai City Museum',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'museum',
    difficulty: 'Accessible',
    duration: 'Half-Day · 1.5h',
    microExploration: true,
    bestMonths: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    seasonLabel: 'Year-Round',
    lat: 18.9790,
    lng: 72.8347,
    posterBg: 'from-amber-900 via-neutral-900 to-[#14181C]',
    ratingAvg: 4.8,
    ratingCount: 310,
    tagline: 'Mumbai’s oldest museum restored to Palladian splendor.',
    description: 'Mumbai’s oldest museum restored to Palladian splendor with gilded ceilings, Minton tile floors, and intricate 19th-century dioramas chronicling the city’s evolution.',
    historicalNote: 'Recipient of the UNESCO Asia-Pacific Award of Excellence for Cultural Heritage Conservation; showcases Bidriware, lacquerware, and archival maps of Bombay’s seven islands.',
    monthlyRatings: [84, 82, 74, 65, 60, 72, 80, 82, 85, 88, 90, 92],
    reviews: []
  },
  {
    id: 'dest-lohagad',
    name: 'Lohagad Fort & Vinchukata Ridge',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'trek',
    difficulty: 'Easy',
    duration: 'Half-Day · 2.5h',
    microExploration: true,
    bestMonths: [5, 6, 7, 8, 9, 10, 11],
    seasonLabel: 'Monsoon (Jul–Sep)',
    lat: 18.7098,
    lng: 73.4757,
    posterBg: 'from-teal-950 via-emerald-950 to-[#14181C]',
    ratingAvg: 4.6,
    ratingCount: 530,
    tagline: 'Beginner-friendly Sahyadri fort overlooking Pawna Lake.',
    description: 'Beginner-friendly Sahyadri fort overlooking Pawna Lake, famous for its four monumental stone gateways and the scorpion-tail Vinchukata fortification spur.',
    historicalNote: 'Served as Chhatrapati Shivaji Maharaj’s treasury fort; its stone steps make it ideal for half-day monsoon micro-adventures from Mumbai or Pune.',
    monthlyRatings: [62, 58, 40, 28, 30, 82, 98, 100, 90, 72, 68, 65],
    reviews: []
  },
  {
    id: 'dest-hampi',
    name: 'Hampi — Vittala Temple & Boulder Trails',
    region: 'Deccan & West',
    country: 'India',
    category: 'landmark',
    difficulty: 'Moderate',
    duration: '2 Days · 2d',
    microExploration: false,
    bestMonths: [9, 10, 11, 0, 1],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 15.3422,
    lng: 76.4750,
    posterBg: 'from-amber-900 via-orange-950 to-[#14181C]',
    ratingAvg: 5.0,
    ratingCount: 840,
    tagline: 'Surreal golden granite boulder hills interspersed with Vijayanagara temples.',
    description: 'Surreal golden granite boulder hills interspersed with Vijayanagara temple complexes, the iconic Stone Chariot, musical pillars, and coracle rides on the Tungabhadra.',
    historicalNote: 'Once the second-largest medieval city in the world; sunrise from Matanga Hill reveals the sacred center aligned along cardinal axes.',
    monthlyRatings: [96, 92, 65, 32, 25, 42, 55, 62, 70, 88, 98, 100],
    reviews: [
      {
        id: 'rev-3',
        author: 'Aarav Rao',
        rating: 5.0,
        date: '2026-11-21',
        comment: 'Climbed Matanga Hill at 5:30 AM before exploring Vittala Temple’s musical pillars. Crisp November weather.',
        tags: ['Sunrise Spot', 'Architectural Marvel']
      }
    ]
  },
  {
    id: 'dest-ellora',
    name: 'Ellora Caves (Kailasa Monolith)',
    region: 'Deccan & West',
    country: 'India',
    category: 'landmark',
    difficulty: 'Moderate',
    duration: 'Full Day · 4h',
    microExploration: false,
    bestMonths: [9, 10, 11, 0, 1],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 20.0268,
    lng: 75.1771,
    posterBg: 'from-amber-950 via-stone-950 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 710,
    tagline: 'Monumental Buddhist, Hindu, and Jain cave temples.',
    description: 'Monumental Buddhist, Hindu, and Jain cave temples excavated side-by-side in Charanandri basalt cliffs, anchored by the top-down carved Kailasa Temple (Cave 16).',
    historicalNote: 'Over 400,000 tons of basalt rock were excavated over generations to sculpt Cave 16 from a single contiguous cliff without mortar.',
    monthlyRatings: [94, 90, 62, 35, 30, 58, 75, 80, 82, 90, 96, 98],
    reviews: []
  },
  {
    id: 'dest-calico',
    name: 'Calico Museum of Textiles',
    region: 'Deccan & West',
    country: 'India',
    category: 'museum',
    difficulty: 'Accessible',
    duration: 'Half-Day · 2.5h',
    microExploration: true,
    bestMonths: [9, 10, 11, 0, 1, 2],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 23.0538,
    lng: 72.5924,
    posterBg: 'from-amber-950 via-neutral-900 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 280,
    tagline: 'Housed in traditional carved wooden Gujarati havelis.',
    description: 'Housed in traditional carved wooden Gujarati havelis, showcasing royal Mughal tent hangings, double-ikat Patola silks, and centuries-old Pichwai paintings.',
    historicalNote: 'Founded in 1949 by Gautam and Gira Sarabhai; features a serene courtyard stepwell and strict climate-controlled galleries.',
    monthlyRatings: [95, 92, 70, 42, 35, 45, 55, 60, 68, 85, 96, 98],
    reviews: []
  },
  {
    id: 'dest-tadoba',
    name: 'Tadoba-Andhari Tiger Reserve',
    region: 'Deccan & West',
    country: 'India',
    category: 'park',
    difficulty: 'Accessible',
    duration: '2 Days · 2d',
    microExploration: false,
    bestMonths: [2, 3, 4],
    seasonLabel: 'Spring (Mar–May)',
    lat: 20.2484,
    lng: 79.3607,
    posterBg: 'from-emerald-950 via-green-950 to-[#14181C]',
    ratingAvg: 4.8,
    ratingCount: 460,
    tagline: 'Maharashtra’s oldest and largest national park.',
    description: 'Maharashtra’s oldest and largest national park, where dry deciduous teak forests and Tadoba Lake host dense populations of Bengal tigers, sloth bears, and dholes.',
    historicalNote: 'Core zones close during peak monsoon (Jul–Sep); summer months concentrate wildlife around perennial waterholes like Telia and Tadoba Lake.',
    monthlyRatings: [76, 82, 94, 100, 98, 65, 20, 20, 25, 68, 74, 78],
    reviews: []
  },
  {
    id: 'dest-valley-flowers',
    name: 'Valley of Flowers National Park',
    region: 'Himalayas & North',
    country: 'India',
    category: 'park',
    difficulty: 'Strenuous',
    duration: '3 Days · 4d',
    microExploration: false,
    bestMonths: [6, 7, 8],
    seasonLabel: 'Monsoon (Jul–Sep)',
    lat: 30.7280,
    lng: 79.6053,
    posterBg: 'from-teal-900 via-emerald-900 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 650,
    tagline: 'A UNESCO World Heritage glacial valley carpeting with endemic alpine wildflowers.',
    description: 'A UNESCO World Heritage glacial valley nestled between Zanskar and Great Himalayan ranges, carpeting with 600+ species of endemic alpine wildflowers every monsoon.',
    historicalNote: 'Closed under heavy snow from November to May; mid-August brings peak blooms of Himalayan blue poppies and Brahma Kamal.',
    monthlyRatings: [0, 0, 0, 0, 15, 65, 96, 100, 88, 25, 0, 0],
    reviews: []
  },
  {
    id: 'dest-mehrangarh',
    name: 'Mehrangarh Fort & Museum',
    region: 'Himalayas & North',
    country: 'India',
    category: 'landmark',
    difficulty: 'Accessible',
    duration: 'Half-Day · 3h',
    microExploration: true,
    bestMonths: [9, 10, 11, 0, 1],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 26.2986,
    lng: 73.0185,
    posterBg: 'from-orange-950 via-amber-950 to-[#14181C]',
    ratingAvg: 4.9,
    ratingCount: 790,
    tagline: 'Towering 400 feet above Jodhpur’s cobalt-blue old quarter.',
    description: 'Towering 400 feet above Jodhpur’s cobalt-blue old quarter, housing palatial courtyards, royal palanquins, armory galleries, and Rao Jodha Desert Rock Park.',
    historicalNote: 'Built by Rao Jodha in 1459; features an exemplary museum audio guide and elevator access to the upper ramparts.',
    monthlyRatings: [96, 94, 72, 38, 28, 35, 52, 58, 66, 88, 98, 100],
    reviews: []
  },
  {
    id: 'dest-nat-museum',
    name: 'National Museum of India',
    region: 'Himalayas & North',
    country: 'India',
    category: 'museum',
    difficulty: 'Accessible',
    duration: 'Half-Day · 3h',
    microExploration: true,
    bestMonths: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    seasonLabel: 'Year-Round',
    lat: 28.6119,
    lng: 77.2193,
    posterBg: 'from-amber-950 via-neutral-900 to-[#14181C]',
    ratingAvg: 4.7,
    ratingCount: 430,
    tagline: 'Spanning 5,000 years of Indian civilization.',
    description: 'Spanning 5,000 years of Indian civilization from the Harappan Dancing Girl bronze to Gandhara sculptures, Central Asian Silk Road murals, and Chola bronzes.',
    historicalNote: 'Inaugurated in 1949; houses sacred Buddhist relics from Piprahwa alongside a dedicated gallery of pre-Columbian and Western art.',
    monthlyRatings: [92, 90, 78, 60, 55, 62, 74, 78, 82, 88, 94, 95],
    reviews: []
  },
  {
    id: 'dest-kalavantin',
    name: 'Prabalgad & Kalavantin Durg',
    region: 'Sahyadri & Mumbai',
    country: 'India',
    category: 'trek',
    difficulty: 'Strenuous',
    duration: 'Full Day · 4h',
    microExploration: true,
    bestMonths: [9, 10, 11, 0, 1],
    seasonLabel: 'Winter (Oct–Feb)',
    lat: 18.9776,
    lng: 73.2211,
    posterBg: 'from-rose-950 via-stone-900 to-[#14181C]',
    ratingAvg: 4.8,
    ratingCount: 580,
    tagline: 'Iconic rock-cut staircase spiraling up a sheer basalt pinnacle.',
    description: 'Iconic rock-cut staircase spiraling up a sheer basalt pinnacle between Matheran and Panvel, offering panoramic views of Mumbai’s skyline and Morbe Dam.',
    historicalNote: 'Post-monsoon and winter provide optimal grip on the exposed rock-cut steps leading to the summit pinnacle.',
    monthlyRatings: [94, 88, 52, 30, 28, 62, 75, 78, 84, 92, 100, 98],
    reviews: []
  }
];

export const INITIAL_VISIT_LOGS: VisitLog[] = [
  {
    id: 'log-init-1',
    placeId: 'dest-rajmachi',
    placeName: 'Rajmachi Fort (Shrivardhan & Manaranjan)',
    region: 'Sahyadri & Mumbai',
    date: '2026-08-16',
    season: 'Monsoon',
    rating: 5.0,
    tags: ['Monsoon Magic', 'Empty Trail', 'Steep Scrambles'],
    photos: [],
    comment: 'Auto-detected from Kondhane trailhead photos. Dozens of seasonal waterfalls cascading right over the forest path!',
    favorite: true,
    createdAt: '2026-08-16T10:00:00Z'
  },
  {
    id: 'log-init-2',
    placeId: 'dest-csmvs',
    placeName: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
    region: 'Sahyadri & Mumbai',
    date: '2026-10-11',
    season: 'Winter',
    rating: 4.5,
    tags: ['Architectural Marvel', 'Kid-Friendly', 'Moderate Crowd'],
    photos: [],
    comment: 'Spent a quiet Sunday morning in the Miniature Painting and Sculpture galleries—the domed central rotunda is timeless.',
    favorite: true,
    createdAt: '2026-10-11T12:00:00Z'
  },
  {
    id: 'log-init-3',
    placeId: 'dest-hampi',
    placeName: 'Hampi — Vittala Temple & Boulder Trails',
    region: 'Deccan & West',
    date: '2026-11-21',
    season: 'Winter',
    rating: 5.0,
    tags: ['Sunrise Spot', 'Architectural Marvel'],
    photos: [],
    comment: 'Climbed Matanga Hill at 5:30 AM before exploring Vittala Temple’s musical pillars. Crisp November weather.',
    favorite: true,
    createdAt: '2026-11-21T06:00:00Z'
  }
];

export const INITIAL_BUCKET_LIST = [
  { placeId: 'dest-harishchandragad', addedAt: '2026-09-01T00:00:00Z' },
  { placeId: 'dest-ellora', addedAt: '2026-09-05T00:00:00Z' },
  { placeId: 'dest-bhau-daji', addedAt: '2026-09-10T00:00:00Z' },
  { placeId: 'dest-valley-flowers', addedAt: '2026-09-15T00:00:00Z' }
];

export const INITIAL_ITINERARIES: Itinerary[] = [
  {
    id: 'list-sahyadri',
    title: 'Best Monsoon Forts & Caves Near Mumbai',
    duration: '2 Days',
    seasonVibe: 'Monsoon (Jul–Sep)',
    description: 'Classic Sahyadri weekend treks and 2nd-century rock-cut caves easily reachable via Karjat/Lonavala local trains.',
    saved: true,
    aiGenerated: false,
    days: [
      {
        dayNumber: 1,
        title: 'Day 1 · Morning & Afternoon',
        stops: [
          { placeId: 'dest-bhaja', placeName: 'Bhaja & Karla Rock-Cut Caves', tip: 'Explore 2nd-century wooden chaitya arches.' },
          { placeId: 'dest-lohagad', placeName: 'Lohagad Fort & Vinchukata Ridge', tip: 'Walk out onto scorpion tail ridge.' }
        ]
      },
      {
        dayNumber: 2,
        title: 'Day 2 · Sunrise',
        stops: [
          { placeId: 'dest-rajmachi', placeName: 'Rajmachi Fort (Shrivardhan & Manaranjan)', tip: 'Start trek from Udhewadi plateau.' }
        ]
      }
    ]
  },
  {
    id: 'list-mumbai-micro',
    title: 'Mumbai Half-Day Museum & Heritage Circuit',
    duration: 'Half-Day',
    seasonVibe: 'Year-Round',
    description: 'Zero-travel micro-exploration trail pairing Mumbai’s finest Indo-Saracenic and Palladian city museums.',
    saved: true,
    aiGenerated: false,
    days: [
      {
        dayNumber: 1,
        title: 'Stop 1 & 2',
        stops: [
          { placeId: 'dest-csmvs', placeName: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', tip: 'Start at 10:30 AM.' },
          { placeId: 'dest-bhau-daji', placeName: 'Dr. Bhau Daji Lad Mumbai City Museum', tip: 'Explore 19th-century Bombay dioramas.' }
        ]
      }
    ]
  },
  {
    id: 'list-deccan',
    title: '3-Day Deccan Rock-Cut & Boulder Heritage Circuit',
    duration: '3 Days',
    seasonVibe: 'Winter (Oct–Feb)',
    description: 'From Aurangabad’s monolithic basalt temples to the granite boulder ruins of Vijayanagara.',
    saved: true,
    aiGenerated: false,
    days: [
      {
        dayNumber: 1,
        title: 'Day 1',
        stops: [
          { placeId: 'dest-ellora', placeName: 'Ellora Caves (Kailasa Monolith)', tip: 'Dedicate 4 hours to Cave 16.' }
        ]
      },
      {
        dayNumber: 2,
        title: 'Day 2–3',
        stops: [
          { placeId: 'dest-hampi', placeName: 'Hampi — Vittala Temple & Boulder Trails', tip: 'Bicycle through boulder-strewn ruins.' }
        ]
      }
    ]
  }
];
