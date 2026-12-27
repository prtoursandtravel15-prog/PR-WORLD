export type TourCategory = 'domestic' | 'international' | 'pilgrimage' | 'group' | 'honeymoon';

export type DomesticRegion = 'south' | 'north';

export type IconKey =
  | 'beach'
  | 'diving'
  | 'fort'
  | 'landscape'
  | 'compass'
  | 'plane'
  | 'temple'
  | 'heart';

export interface TourDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  enquiryLabel: string;
  category: TourCategory;
  region?: DomesticRegion;
  duration: string;
  price: string;
  priceLabel?: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  icon?: IconKey;
  featured?: boolean;
  departureDate?: string;
  seatsStatus?: string;
  bestSeason: string;
  hotelTier: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: TourDay[];
}

export const WHATSAPP_NUMBER = '919552538353';
export const PHONE_DISPLAY_CALL = '+91 77579 38353';
export const PHONE_DISPLAY_WHATSAPP = '+91 95525 38353';
export const EMAIL_ADDRESS = 'holidays@theprworld.com';
export const WEBSITE_URL = 'https://www.theprworld.com';
export const WEBSITE_DISPLAY = 'www.theprworld.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrB6ZSt_5DwxxgwzLL6BSCJIBJl9KA_c1EImQxKXR7DfVhrGYqI-L_LuL-UNlL4Tku3atZWE0gRIcVPVlLFwF27jEzFSsLIhCCWGE0J6zQvpLPevID_gf9IQmXN2cmpm6o3rTfC6SJ_umgMJ7gDXOwaq5W-7_WekvY97e33QViywlaaBqi4BNUJqTJWO31WN2xd88hYEI-skvAmS-vVe_hYlh9unBVO4_349G4K0AjRb0vPQoaoXgE8jlKSW-A';

export const PILGRIMAGE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrD0QkuoyqJc8xsx44tLsmI3Y3lomcczDa8ppJJjd85F037NzsNcQqVITZqkdNkITN-XLyQk-Xhp7cT8Hc1JQ1INGW1VaKjf22TkzgGr01Zigpv4G_gwkB_je8QRNczTyh9YqnqzpfBns1wKf0e--IEigHKU4l7Fxq0GTfSgC36eXBmFLh9QTBV9XexzZpLzAp90L2SeW4mbnewHBOAbo88D76nZXKYWOnvQW-5XHvNPzhBb0tS3VoxYL4J67_Es';

export const HONEYMOON_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrB9LQU_mwvW-z5REp88MaGSqskkcWisJs-BNptbPF60aVDtx1OdDYcD0hGAjdNTPdRhbw1nrHeepoIsu1OltQck4u22H4NS6a9nARQPdxF-B4xNN97NvLJmD00rGf9E3RlXCYzFZ4BPCwpmJ0UpUC31h9oJyw5vpuKdJzBNE9kmkAk6qepSRUbFGpkDJMI_7dCWH5_ivvhkf04AYS4jLNwfjKz5pEef4AC6-IPjYrmfAtLKVtnPsbXW47jbVTV2gh0';

export const DOMESTIC_TOURS: TourPackage[] = [
  {
    id: 'kerala',
    title: 'Kerala Backwaters',
    enquiryLabel: 'Kerala Backwaters (5N/6D)',
    category: 'domestic',
    region: 'south',
    featured: true,
    duration: '5N / 6D',
    price: 'From ₹24,999',
    summary: 'Munnar tea hills, Thekkady spice gardens, and private Alleppey houseboat cruise.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3FHgukCCdavf22KuR6aHarLXCK5skBFK8QVqvbI3vRUXzFH19HYTN-L6QRxFQooxQMH3TPRe2sQkU5wjCJgXD2NpeM9PCp5q8pnOCvoliIKfZOylnjV3A_k4LU2i-0bQc70Re7vUlalxR3FMrEN1N4eeU5FO78Z_fmUqQmrDBLQF34nMku16jfp3LWhplXhmape4AMnFEqvv-FXxQ8adkseXa-ziVkn9kronsAroi4J_pOEQ',
    imageAlt: 'Kerala luxury wooden houseboat on emerald backwaters',
    bestSeason: 'Oct – Mar',
    hotelTier: '4-Star Heritage Resorts & Deluxe Private Houseboat',
    inclusions: [
      'Private AC chauffeur-driven sedan/SUV throughout',
      '5 nights accommodation with daily breakfast',
      'All meals onboard private Alleppey houseboat',
      'Munnar tea museum & Periyar spice plantation visit',
    ],
    exclusions: ['Airfare / train tickets', 'Personal expenses & camera fees', 'Optional Ayurvedic treatments'],
    itinerary: [
      { day: 1, title: 'Arrive Kochi & Drive to Munnar', description: 'Scenic drive past Cheeyappara and Valara waterfalls to misty Munnar tea estates.' },
      { day: 2, title: 'Munnar Sightseeing', description: 'Explore Eravikulam National Park, Mattupetty Dam, Echo Point, and Tea Museum.' },
      { day: 3, title: 'Munnar to Thekkady', description: 'Spice garden walk, Periyar Lake wildlife boat cruise, and evening Kathakali show.' },
      { day: 4, title: 'Alleppey Private Houseboat', description: 'Board a traditional kettuvallam for a serene cruise through palm-fringed canals.' },
      { day: 5, title: 'Alleppey to Kochi Heritage', description: 'Visit Fort Kochi, Chinese Fishing Nets, Mattancherry Palace, and sunset promenade.' },
      { day: 6, title: 'Departure from Kochi', description: 'Transfer to Cochin International Airport with fond memories of God’s Own Country.' },
    ],
  },
  {
    id: 'kashmir',
    title: 'Kashmir Paradise',
    enquiryLabel: 'Kashmir Paradise (6N/7D)',
    category: 'domestic',
    region: 'north',
    featured: true,
    duration: '6N / 7D',
    price: 'From ₹32,500',
    summary: 'Srinagar Dal Lake houseboat, Gulmarg Gondola, Pahalgam valleys, and Sonamarg.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAuLmOcvDf0ar-XTtj6jux9H8XTVfDPaD6ofnDwWLxOcmyvgA6CU26pGrdXumkO9gel5syFCpYqJvxIc8SaePObGVgNTxNio4BUzA3YUJpZ8g9YyeuCIiQ4vQhMRMLx3u0HlBeGxGCmTvnbV_CcoDhAI-yA6SpNjy0GGFWXaPG7zRPCbwbaIPaQIkMChDswEGlLNm-2Cno-rGTbvtEErzcp3hhugYYu5bj1kAcj5Zz4M5EIkzc',
    imageAlt: 'Kashmir Dal Lake shikara with Himalayan peaks',
    bestSeason: 'Mar – Oct (Dec – Feb for Snow)',
    hotelTier: '4-Star Boutique Hotels & Luxury Cedar Houseboat',
    inclusions: [
      '6 nights stay including 1 night Srinagar houseboat',
      'Breakfast & dinner daily (pure vegetarian options)',
      'Complimentary 1-hour sunset shikara ride on Dal Lake',
      'Private heated vehicle for all transfers & sightseeing',
    ],
    exclusions: ['Flights to/from Srinagar', 'Gondola Phase 1 & 2 tickets', 'Pony rides & local union cabs'],
    itinerary: [
      { day: 1, title: 'Arrive Srinagar & Dal Lake Shikara', description: 'Check into your lakeside houseboat and glide across Dal Lake at golden hour.' },
      { day: 2, title: 'Mughal Gardens & Old City', description: 'Visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple.' },
      { day: 3, title: 'Sonamarg Day Excursion', description: 'Drive through Sind Valley to the Meadow of Gold with optional Thajiwas Glacier trip.' },
      { day: 4, title: 'Srinagar to Gulmarg', description: 'Ascend to Gulmarg meadows and enjoy the iconic Gulmarg Gondola cable car.' },
      { day: 5, title: 'Gulmarg to Pahalgam', description: 'Stop at Pampore saffron fields and Avantipura ruins on your way to Pahalgam.' },
      { day: 6, title: 'Pahalgam Valleys', description: 'Explore Betaab Valley, Aru Valley, and Chandanwari beside the Lidder River.' },
      { day: 7, title: 'Srinagar Departure', description: 'Airport transfer after shopping for Kashmiri pashmina, saffron, and walnuts.' },
    ],
  },
  {
    id: 'rajasthan',
    title: 'Royal Rajasthan',
    enquiryLabel: 'Royal Rajasthan (6N/7D)',
    category: 'domestic',
    region: 'north',
    featured: true,
    duration: '6N / 7D',
    price: 'From ₹29,999',
    summary: 'Jaipur forts, Udaipur lake palaces, Jodhpur blue city, and Jaisalmer luxury desert camp.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwietV1AndDFSHbWM6LBLdSWNsq149pyly7LdhjSVjtddImeXt9uxUm6Ys4G5Z1Mu6KeiHlRGnSYqLOHkDaAkuYhK2-7avC1ZCvXOdCL7b_OS71DKaGl3udOvJG7_g0fFxctWcMu2hxnM2JyNm4niZFQSYKRuLCp7rIkU2wHhCWLCbihiwBrSzdnpkT1qxrrzuVjSG7tUtnUhtjkiPB_fMl_6Zy6E_tphA-0q54VfEYxsb4l4LPqkM',
    imageAlt: 'Udaipur heritage palace overlooking Lake Pichola at sunset',
    bestSeason: 'Oct – Mar',
    hotelTier: 'Heritage Havelis & Luxury Swiss Desert Camp',
    inclusions: [
      '6 nights heritage hotel & desert tent stays with breakfast',
      'Cultural folk evening & dinner at Sam Sand Dunes',
      'Boat ride on Lake Pichola in Udaipur',
      'Private AC vehicle with experienced Rajasthan chauffeur',
    ],
    exclusions: ['Monument entry tickets', 'Flights / train fare', 'Optional jeep safari & royal dining upgrades'],
    itinerary: [
      { day: 1, title: 'Arrive Jaipur — The Pink City', description: 'Check in, visit Birla Temple, and explore Chokhi Dhani village culture in the evening.' },
      { day: 2, title: 'Amber Fort & Royal Jaipur', description: 'Tour Amber Fort, Hawa Mahal, City Palace, and Jantar Mantar observatory.' },
      { day: 3, title: 'Jaipur to Jodhpur', description: 'Scenic drive to the Blue City; evening stroll around the historic Clock Tower bazaar.' },
      { day: 4, title: 'Mehrangarh Fort to Jaisalmer', description: 'Explore Mehrangarh Fort and Jaswant Thada before departing for Jaisalmer.' },
      { day: 5, title: 'Jaisalmer Fort & Desert Camp', description: 'Tour Sonar Quila and Patwon Ki Haveli, then enjoy a camel sunset and bonfire camp.' },
      { day: 6, title: 'Transfer to Udaipur', description: 'Travel to the City of Lakes with an evening sunset boat ride on Lake Pichola.' },
      { day: 7, title: 'Udaipur City Palace & Departure', description: 'Visit City Palace and Saheliyon-ki-Bari before your onward journey home.' },
    ],
  },
  {
    id: 'northeast',
    title: 'North East Wonders',
    enquiryLabel: 'North East Wonders (6N/7D)',
    category: 'domestic',
    region: 'north',
    featured: true,
    duration: '6N / 7D',
    price: 'From ₹31,000',
    summary: 'Gangtok monasteries, Tsomgo Lake, Darjeeling sunrise, Shillong, and Kaziranga.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCE7oc4oA_p8ThVxrwhq5aBe_orlD6FBPMfa6sXpGnMK5C5gFz8idsi4kC2g0YkLk8K0nP8EQZDj2HimdRwzLZjPI7F-L1caqQL-6koU2C6MG0TRicV6GU2HUPQeWIZFU6Ucmqk79D9t7PheG2Chsdip11OoAP0H1BZzrv2o-Q4BthM9loKiNe_WIB4JUL-qFtyByQPZFqoeRmhcuxbS-s58OifdHPASCTWkd6odsvMARqKmS5HBo18',
    imageAlt: 'Scenic emerald hills and tea gardens in North East India',
    bestSeason: 'Oct – May',
    hotelTier: '4-Star Mountain Boutique Resorts',
    inclusions: [
      '6 nights mountain resort stays with daily breakfast',
      'Protected area permits for Tsomgo Lake & Baba Mandir',
      'Dedicated SUV for Himalayan terrain',
      'Darjeeling Tiger Hill sunrise excursion',
    ],
    exclusions: ['Bagdogra flights / NJP rail fare', 'Nathula Pass permit fees', 'Toy train joyride tickets'],
    itinerary: [
      { day: 1, title: 'Arrive Bagdogra & Drive to Gangtok', description: 'Follow the emerald Teesta River valley up to Sikkim’s capital.' },
      { day: 2, title: 'Tsomgo Lake & Baba Mandir', description: 'High-altitude excursion past alpine rhododendron valleys and glacial waters.' },
      { day: 3, title: 'Gangtok Monasteries & Ropeway', description: 'Rumtek Monastery, Namgyal Institute of Tibetology, and scenic MG Marg.' },
      { day: 4, title: 'Gangtok to Darjeeling', description: 'Drive across lush tea estates into the Queen of the Hills.' },
      { day: 5, title: 'Tiger Hill & Heritage Tea Trail', description: 'Witness Kanchenjunga sunrise, Batasia Loop, and Himalayan Mountaineering Institute.' },
      { day: 6, title: 'Mirik Lake & Optional Extension', description: 'Tranquil day excursion to Mirik pine forests and Indo-Nepal border.' },
      { day: 7, title: 'Departure via Bagdogra', description: 'Private transfer to the airport or station with freshly packed Darjeeling tea.' },
    ],
  },
  {
    id: 'goa',
    title: 'Goa Coastal Retreat',
    enquiryLabel: 'Goa Coastal Retreat (3N/4D)',
    category: 'domestic',
    region: 'south',
    featured: false,
    duration: '3N / 4D',
    price: '₹15,999',
    summary: 'South Goa beachfront resorts, heritage Latin Quarter walks, and sunset yacht cruises.',
    icon: 'beach',
    bestSeason: 'Oct – Apr',
    hotelTier: '4-Star Beachfront Resort in South Goa',
    inclusions: [
      '3 nights resort stay with daily buffet breakfast',
      'Return airport transfers in private AC car',
      'Guided Fontainhas Latin Quarter & Old Goa churches tour',
      'Mandovi River sunset cruise tickets',
    ],
    exclusions: ['Airfare', 'Water sports & yacht charter upgrades', 'Lunch & dinner'],
    itinerary: [
      { day: 1, title: 'Arrive Goa & Beachfront Check-in', description: 'Relax at your South Goa resort with a private sunset stroll along the shore.' },
      { day: 2, title: 'Heritage Goa & Mandovi Cruise', description: 'Visit Basilica of Bom Jesus, Fontainhas lanes, and enjoy a twilight cruise.' },
      { day: 3, title: 'Leisure & Coastal Exploration', description: 'Visit Palolem, Cabo de Rama Fort, or enjoy resort spa amenities.' },
      { day: 4, title: 'Departure', description: 'Leisurely breakfast followed by private airport drop.' },
    ],
  },
  {
    id: 'andaman',
    title: 'Andaman Emerald Isles',
    enquiryLabel: 'Andaman Emerald Isles (5N/6D)',
    category: 'domestic',
    region: 'south',
    featured: false,
    duration: '5N / 6D',
    price: '₹34,999',
    summary: 'Port Blair, Havelock Radhanagar Beach, Neil Island coral reefs, and private ferry transfers.',
    icon: 'diving',
    bestSeason: 'Nov – May',
    hotelTier: '4-Star Beach Resorts & Premium Private Ferry',
    inclusions: [
      '5 nights island resorts with daily breakfast',
      'Private high-speed cruise ferries (Makruzz / Nautika)',
      'Cellular Jail Light & Sound Show tickets',
      'Dedicated AC transfers on all islands',
    ],
    exclusions: ['Flights to Port Blair', 'Scuba diving / sea walk fees', 'Meals outside breakfast'],
    itinerary: [
      { day: 1, title: 'Arrive Port Blair', description: 'Corbyn’s Cove Beach and evening Cellular Jail Light & Sound show.' },
      { day: 2, title: 'Ferry to Havelock Island', description: 'Witness sunset at Asia’s top-rated Radhanagar Beach.' },
      { day: 3, title: 'Elephant Beach Coral Reefs', description: 'Boat excursion for snorkeling and glass-bottom reef viewing.' },
      { day: 4, title: 'Neil Island Natural Bridge', description: 'Explore Bharatpur, Laxmanpur Beach, and the coral rock arch.' },
      { day: 5, title: 'Return to Port Blair', description: 'Afternoon ferry back and local handicraft shopping.' },
      { day: 6, title: 'Departure from Port Blair', description: 'Transfer to Veer Savarkar Airport.' },
    ],
  },
  {
    id: 'mysore',
    title: 'Mysore Royal Heritage',
    enquiryLabel: 'Mysore Royal Heritage (3N/4D)',
    category: 'domestic',
    region: 'south',
    featured: false,
    duration: '3N / 4D',
    price: '₹14,500',
    summary: 'Illuminated Mysore Palace, Chamundi Hills, Brindavan Gardens, and Coorg coffee estates.',
    icon: 'fort',
    bestSeason: 'Sep – Mar',
    hotelTier: '4-Star Heritage Hotel & Coffee Estate Resort',
    inclusions: [
      '3 nights stay with daily breakfast',
      'Private AC chauffeur-driven vehicle ex-Bengaluru/Mysore',
      'Mysore Palace & Brindavan Gardens sightseeing',
      'Coorg coffee plantation guided walk',
    ],
    exclusions: ['Monument entry tickets', 'Personal expenses', 'Lunches & dinners'],
    itinerary: [
      { day: 1, title: 'Arrive Mysore', description: 'Tour St. Philomena’s Church, Mysore Palace illumination, and Brindavan Gardens.' },
      { day: 2, title: 'Chamundi Hills to Coorg', description: 'Stop at Golden Temple Bylakuppe en route to Coorg’s misty coffee hills.' },
      { day: 3, title: 'Coorg Nature & Spice Trail', description: 'Abbey Falls, Raja’s Seat viewpoint, Dubare Elephant Camp, and estate coffee tasting.' },
      { day: 4, title: 'Departure', description: 'Drive back to Mysore or Bengaluru airport/station.' },
    ],
  },
  {
    id: 'ooty',
    title: 'Ooty & Coonoor Hills',
    enquiryLabel: 'Ooty & Coonoor Hills (4N/5D)',
    category: 'domestic',
    region: 'south',
    featured: false,
    duration: '4N / 5D',
    price: '₹18,999',
    summary: 'Nilgiri Mountain Railway toy train, Doddabetta Peak, botanical gardens, and misty tea villas.',
    icon: 'landscape',
    bestSeason: 'Oct – Jun',
    hotelTier: '4-Star Hill Resort & Colonial Tea Bungalow',
    inclusions: [
      '4 nights hill station stay with daily breakfast',
      'Private AC car ex-Coimbatore',
      'Nilgiri Mountain Toy Train assistance (subject to rail slots)',
      'Guided Coonoor tea factory tasting',
    ],
    exclusions: ['Train / air tickets', 'Boating & entry fees', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Coimbatore to Ooty', description: 'Ascend through 36 hairpin bends into the fragrant Nilgiri hills.' },
      { day: 2, title: 'Ooty Botanical & Lake Tour', description: 'Government Botanical Gardens, Rose Garden, Doddabetta Peak, and Ooty Lake.' },
      { day: 3, title: 'Coonoor Toy Train & Sim’s Park', description: 'Heritage rail ride to Coonoor, Dolphin’s Nose, and tea estate tour.' },
      { day: 4, title: 'Pykara Falls & Pine Forests', description: 'Day excursion to Emerald Lake, Pykara Dam, and Wenlock Downs.' },
      { day: 5, title: 'Departure via Coimbatore', description: 'Descend with artisanal Nilgiri teas and handmade chocolates.' },
    ],
  },
];

export const INTERNATIONAL_TOURS: TourPackage[] = [
  {
    id: 'dubai',
    title: 'Dubai & Abu Dhabi Royale',
    enquiryLabel: 'Dubai & Abu Dhabi Royale (5N/6D)',
    category: 'international',
    featured: true,
    duration: '5N / 6D',
    price: 'From ₹64,999',
    summary: 'Burj Khalifa 124th floor, Marina yacht dinner cruise, VIP desert safari, and Ferrari World.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-7jfC0fLwblNRV2oLsBJLE13BUBVAzQ5KpZAyr90UHFYFKiGIqJ3YqHgTJjQQfIz7KrSdf6_qrmEy-Xi7Tqx9I-z3zF4oMGHNTt6dM7mOoTiKaugxQuYiMYdG7aJW49AQqqBN1N2k49oI7WYp3pFqYz2qORc4fa2PN-ZoCe9zMp9lbEL8ZdUUiic54p02BB5-ptKlFUMOn3NywwFnUJwdq0pKJaTq_41pnwc-FJ1AYMke_A',
    imageAlt: 'Dubai Marina skyline and luxury yacht at twilight',
    bestSeason: 'Oct – Apr',
    hotelTier: '5-Star Downtown / Marina Hotel',
    inclusions: [
      '5 nights 5-star hotel stay with daily breakfast',
      'UAE single-entry tourist visa assistance & insurance',
      'Burj Khalifa At The Top (124th/125th floor) tickets',
      'Private airport transfers, Dhow cruise & Desert Safari with BBQ dinner',
    ],
    exclusions: ['Return international flights', 'Tourism Dirham fee', 'Optional helicopter / yacht upgrades'],
    itinerary: [
      { day: 1, title: 'Arrive Dubai & Marina Cruise', description: 'Private transfer to your hotel followed by a scenic Dubai Marina dinner cruise.' },
      { day: 2, title: 'City Tour & Burj Khalifa', description: 'Dubai Frame, Jumeirah Mosque, Palm Monorail, and sunset at Burj Khalifa.' },
      { day: 3, title: 'VIP Red Dunes Desert Safari', description: 'Morning leisure followed by dune bashing, camel rides, and live entertainment.' },
      { day: 4, title: 'Abu Dhabi & Grand Mosque', description: 'Sheikh Zayed Grand Mosque, BAPS Hindu Mandir, and Yas Island Ferrari World.' },
      { day: 5, title: 'Museum of the Future & Shopping', description: 'Visit the futuristic museum and explore Dubai Mall & Gold Souk.' },
      { day: 6, title: 'Departure from Dubai', description: 'Private chauffeur transfer to Dubai International Airport.' },
    ],
  },
  {
    id: 'maldives',
    title: 'Maldives Overwater Luxury',
    enquiryLabel: 'Maldives Overwater Luxury (4N/5D)',
    category: 'international',
    featured: true,
    duration: '4N / 5D',
    price: 'From ₹98,500',
    summary: 'All-inclusive water villa stay, speedboat or seaplane transfers, and sunset dolphin cruise.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAPZS4fNRdpthHr9afpuUR1G2YLvXOizn6QZSB8398yuJ5AgOLrT5VlYqWEz4WnsTYGJx-3HzwNe7CSdE9YVAtZ2VnKHjOTjeYg2tjN2Ctutzn4v6-v186d51HoZOq8nhkybEl9S1CnhyLwLPhmBkPGJdPBuk4lSVUDH1DvaYGxOzOYrHSMYkqFfEsdDCIo0e0xLflaFmvpiG6psK4aoBIMTlcrSB03ZK5uFBBFbbaw_yKqOE98',
    imageAlt: 'Maldives overwater villas over turquoise lagoon',
    bestSeason: 'Nov – Apr',
    hotelTier: '5-Star All-Inclusive Overwater Pool Villa Resort',
    inclusions: [
      '2 nights beach villa + 2 nights overwater villa',
      'All-inclusive meal plan & resort green tax',
      'Return speedboat or seaplane transfers from Male',
      'Complimentary sunset dolphin cruise & snorkeling gear',
    ],
    exclusions: ['International flights to Male', 'Paid diving excursions & spa rituals', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Arrive Male & Lagoon Transfer', description: 'Scenic speedboat or seaplane transfer to your private island sanctuary.' },
      { day: 2, title: 'House Reef & Sunset Cruise', description: 'Guided snorkeling followed by a romantic sunset dolphin-spotting cruise.' },
      { day: 3, title: 'Overwater Villa Upgrade', description: 'Direct lagoon access from your private deck with optional floating breakfast.' },
      { day: 4, title: 'Island Wellness & Beach Dinner', description: 'Kayaking, spa relaxation, and curated Indian-continental dining by the water.' },
      { day: 5, title: 'Departure to Male', description: 'Morning swim and seamless transfer for your flight home.' },
    ],
  },
  {
    id: 'bali',
    title: 'Bali Island Sanctuary',
    enquiryLabel: 'Bali Island Sanctuary (6N/7D)',
    category: 'international',
    featured: true,
    duration: '6N / 7D',
    price: 'From ₹54,999',
    summary: 'Ubud private pool villa, Nusa Penida island tour, Uluwatu Kecak sunset, and Kintamani.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDvHYn0RsTy01j0hFZzRK6IlG8603DgqXKuHqjLT4avKqmz-LtbzJKtb22q2lXeX3XvYx44SYUG4kbDwgEcyIk2AwM9OiKtpli6PxLbaAph2fYhHpLwo0BZlhuI0v22Pc1nK77cVzby0twf_dDwqGl8gXocBBtojx7yeT2Cvj_F8F7njvwqBhyrygnC_9RRu3hmAGSfm-9iens-9jp7eZDYQGUn2VmxHeCtuAVxZC9n_E1W',
    imageAlt: 'Bali Ubud rice terraces and stone temple gate',
    bestSeason: 'Apr – Oct',
    hotelTier: 'Private Pool Villa in Ubud & 5-Star Seminyak Resort',
    inclusions: [
      '3 nights Ubud pool villa + 3 nights Seminyak beachfront',
      'Private English-speaking driver & AC SUV',
      'West Nusa Penida fast-boat day tour with lunch',
      'Uluwatu Temple Kecak fire dance tickets',
    ],
    exclusions: ['Return flights to Denpasar', 'Indonesia visa-on-arrival fee', 'Personal shopping & dining'],
    itinerary: [
      { day: 1, title: 'Arrive Bali & Transfer to Ubud', description: 'Settle into your lush jungle private pool villa.' },
      { day: 2, title: 'Kintamani & Tegalalang Terraces', description: 'Mount Batur viewpoint, Tirta Empul water temple, and Bali Swing.' },
      { day: 3, title: 'Gates of Heaven & Water Palace', description: 'Lempuyang Temple sunrise and serene Tirta Gangga gardens.' },
      { day: 4, title: 'Transfer to Seminyak via Tanah Lot', description: 'Scenic coastal transfer stopping at the iconic ocean-rock temple.' },
      { day: 5, title: 'Nusa Penida Island Adventure', description: 'Kelingking Cliff, Broken Beach, Angel’s Billabong, and Crystal Bay.' },
      { day: 6, title: 'Uluwatu Sunset & Kecak Dance', description: 'Morning spa leisure followed by dramatic cliffside performances.' },
      { day: 7, title: 'Departure from Bali', description: 'Airport transfer after picking up Balinese coffee and handicrafts.' },
    ],
  },
  {
    id: 'thailand',
    title: 'Thailand',
    enquiryLabel: 'Thailand Phuket & Krabi (5N/6D)',
    category: 'international',
    featured: false,
    duration: '5N/6D',
    price: '₹38,999',
    summary: 'Bangkok, Phuket, and Krabi island hopping.',
    bestSeason: 'Nov – Apr',
    hotelTier: '4-Star City & Coastal Resorts',
    inclusions: ['5 nights with daily breakfast', 'Phi Phi & 4-Island speedboat tours', 'Private airport transfers'],
    exclusions: ['International flights', 'National park island fees', 'Optional shows'],
    itinerary: [
      { day: 1, title: 'Arrive Phuket', description: 'Resort check-in and Old Phuket Town evening stroll.' },
      { day: 2, title: 'Phi Phi Islands Tour', description: 'Maya Bay, Pileh Lagoon, and beachside lunch.' },
      { day: 3, title: 'Ferry to Krabi', description: 'Scenic sea crossing to Ao Nang limestone cliffs.' },
      { day: 4, title: 'Krabi 4-Island Hopping', description: 'Chicken Island, Poda Island, and emerald lagoon snorkeling.' },
      { day: 5, title: 'Bangkok Temples & Cruise', description: 'Short flight to Bangkok; Golden Buddha and Chao Phraya dinner.' },
      { day: 6, title: 'Departure', description: 'Airport drop after last-minute shopping.' },
    ],
  },
  {
    id: 'singapore',
    title: 'Singapore',
    enquiryLabel: 'Singapore Family Luxury (5N/6D)',
    category: 'international',
    featured: false,
    duration: '5N/6D',
    price: '₹69,500',
    summary: 'Marina Bay Sands, Sentosa, and Universal Studios.',
    bestSeason: 'Year-round',
    hotelTier: '4-Star Central Hotel near Orchard / Marina',
    inclusions: ['5 nights stay with breakfast', 'Universal Studios & Gardens by the Bay', 'Singapore e-Visa & private transfers'],
    exclusions: ['Return airfare', 'Meals not specified', 'Optional Marina Bay SkyPark upgrades'],
    itinerary: [
      { day: 1, title: 'Arrive Singapore & Night Safari', description: 'Meet & greet transfer followed by nocturnal wildlife tram ride.' },
      { day: 2, title: 'City Tour & Gardens by the Bay', description: 'Merlion Park, Cloud Forest, Flower Dome, and Supertree light show.' },
      { day: 3, title: 'Universal Studios Singapore', description: 'Full-day thrill rides and family zones on Sentosa Island.' },
      { day: 4, title: 'Sentosa Cable Car & Wings of Time', description: 'Madame Tussauds, SkyHelix, and beachfront laser finale.' },
      { day: 5, title: 'Leisure & Jewel Changi', description: 'Shopping on Orchard Road and world-famous Rain Vortex.' },
      { day: 6, title: 'Departure', description: 'Seamless transfer to Changi Airport.' },
    ],
  },
  {
    id: 'vietnam',
    title: 'Vietnam',
    enquiryLabel: 'Vietnam Ha Long & Da Nang (6N/7D)',
    category: 'international',
    featured: false,
    duration: '6N/7D',
    price: '₹52,000',
    summary: 'Ha Long Bay luxury cruise, Hanoi, and Da Nang.',
    bestSeason: 'Oct – Apr',
    hotelTier: '4-Star Boutique Hotels & 5-Star Overnight Bay Cruise',
    inclusions: ['6 nights incl. 1 night Ha Long Bay cruise', 'Ba Na Hills Golden Bridge cable car', 'Vietnam e-Visa support'],
    exclusions: ['Flights', 'Beverages on cruise', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Arrive Hanoi Old Quarter', description: 'Cyclo ride past Hoan Kiem Lake and French Quarter cafes.' },
      { day: 2, title: 'Ha Long Bay Overnight Cruise', description: 'Emerald karst sailing, kayaking, and sunset deck dining.' },
      { day: 3, title: 'Flight to Da Nang', description: 'Disembark after tai chi sunrise and fly to central Vietnam.' },
      { day: 4, title: 'Ba Na Hills & Golden Bridge', description: 'Iconic hand-held bridge above the clouds and French Village.' },
      { day: 5, title: 'Hoi An Lantern Town', description: 'Coconut basket boat ride and evening river lanterns.' },
      { day: 6, title: 'Marble Mountains & Leisure', description: 'Explore cave pagodas and My Khe Beach.' },
      { day: 7, title: 'Departure from Da Nang', description: 'Private transfer to the airport.' },
    ],
  },
  {
    id: 'mauritius',
    title: 'Mauritius',
    enquiryLabel: 'Mauritius Lagoon Escape (6N/7D)',
    category: 'international',
    featured: false,
    duration: '6N/7D',
    price: '₹84,999',
    summary: 'Ile aux Cerfs catamaran, lagoon resorts & spa.',
    bestSeason: 'May – Dec',
    hotelTier: '4-Star Superior / 5-Star Beachfront Resort',
    inclusions: ['6 nights half-board (breakfast & dinner)', 'Ile aux Cerfs catamaran cruise', 'Private airport & tour transfers'],
    exclusions: ['International flights', 'Undersea walk & parasailing', 'Lunches'],
    itinerary: [
      { day: 1, title: 'Arrive Mauritius', description: 'Private coastal transfer to your Indian Ocean lagoon resort.' },
      { day: 2, title: 'Ile aux Cerfs Island Cruise', description: 'Catamaran sailing, turquoise lagoon swim, and BBQ lunch.' },
      { day: 3, title: 'North Island & Port Louis', description: 'Pamplemousses Botanical Garden, Citadel Fort, and Caudan Waterfront.' },
      { day: 4, title: 'South Island Wonders', description: 'Chamarel Seven Coloured Earths, Grand Bassin, and Trou aux Cerfs.' },
      { day: 5, title: 'Resort Wellness & Water Sports', description: 'Complimentary kayaking, glass-bottom boat, and spa time.' },
      { day: 6, title: 'Optional Casela Safari', description: 'Leisure day or African wildlife park excursion.' },
      { day: 7, title: 'Departure', description: 'Airport transfer after morning seaside breakfast.' },
    ],
  },
  {
    id: 'nepal',
    title: 'Nepal',
    enquiryLabel: 'Nepal Kathmandu & Pokhara (5N/6D)',
    category: 'international',
    featured: false,
    duration: '5N/6D',
    price: '₹28,500',
    summary: 'Kathmandu Pashupatinath, Pokhara & Nagarkot.',
    bestSeason: 'Sep – May',
    hotelTier: '4-Star Heritage & Lakeview Hotels',
    inclusions: ['5 nights stay with breakfast', 'Private AC vehicle throughout', 'Pashupatinath & Boudhanath guided darshan'],
    exclusions: ['Flights', 'Monument entry tickets', 'Optional Everest scenic flight'],
    itinerary: [
      { day: 1, title: 'Arrive Kathmandu', description: 'Evening aarti at sacred Pashupatinath Temple.' },
      { day: 2, title: 'Kathmandu Heritage Tour', description: 'Swayambhunath, Boudhanath Stupa, and Patan Durbar Square.' },
      { day: 3, title: 'Drive to Pokhara', description: 'Stop at Manakamana cable car temple along the Trishuli River.' },
      { day: 4, title: 'Pokhara Sunrise & Phewa Lake', description: 'Sarangkot Himalayan panorama, Devi’s Fall, and lakeside boating.' },
      { day: 5, title: 'Pokhara to Nagarkot', description: 'Sunset views overlooking Mount Everest range.' },
      { day: 6, title: 'Departure via Kathmandu', description: 'Airport transfer after sunrise tea overlooking the peaks.' },
    ],
  },
];

export const PILGRIMAGE_TOURS: TourPackage[] = [
  {
    id: 'kashi-ayodhya',
    title: 'Kashi Vishwanath & Ayodhya',
    enquiryLabel: 'Kashi & Ayodhya Yatra',
    category: 'pilgrimage',
    duration: '4N / 5D',
    price: 'From ₹19,999',
    summary: 'Ganga Aarti boat view, Kashi Corridor darshan, Prayagraj Triveni Sangam, and Ayodhya Ram Mandir.',
    bestSeason: 'Oct – Mar',
    hotelTier: 'Clean 4-Star Senior-Friendly Hotels (Pure Veg)',
    inclusions: [
      'Assisted VIP corridor darshan coordination',
      'Private boat for evening Dashashwamedh Ganga Aarti',
      'Pure sattvic vegetarian breakfast & dinner',
      'AC Tempo Traveller / sedan with experienced yatra driver',
    ],
    exclusions: ['Train / airfare', 'Personal puja offerings', 'Wheelchair/porter tips'],
    itinerary: [
      { day: 1, title: 'Arrive Varanasi & Ganga Aarti', description: 'Private river boat to witness the mesmerizing evening Ganga Aarti.' },
      { day: 2, title: 'Kashi Vishwanath & Sarnath', description: 'Assisted morning darshan, Annapurna Temple, Kaal Bhairav, and Sarnath.' },
      { day: 3, title: 'Prayagraj Triveni Sangam', description: 'Holy dip at the confluence, Bade Hanuman Ji, and transfer to Ayodhya.' },
      { day: 4, title: 'Ayodhya Ram Mandir Darshan', description: 'Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, and Saryu Aarti.' },
      { day: 5, title: 'Departure', description: 'Transfer to Ayodhya or Varanasi airport/railway station.' },
    ],
  },
  {
    id: 'rameswaram-madurai',
    title: 'Rameswaram & Madurai',
    enquiryLabel: 'Rameswaram & Madurai Yatra',
    category: 'pilgrimage',
    duration: '4N / 5D',
    price: 'From ₹21,500',
    summary: 'Ramanathaswamy 22 Teertham snan, Dhanushkodi, Meenakshi Amman Temple, and Kanyakumari.',
    bestSeason: 'Oct – Mar',
    hotelTier: 'Clean 4-Star South Indian Heritage Stays',
    inclusions: [
      '22 Teertham guided ritual coordination at Rameswaram',
      'Meenakshi Amman & Kanyakumari sunrise darshan',
      'Pure vegetarian daily breakfast & dinner',
      'Dedicated AC vehicle ex-Madurai',
    ],
    exclusions: ['Flights / train fare', 'Temple special entry tickets', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Arrive Madurai', description: 'Evening darshan at the magnificent Meenakshi Amman Temple.' },
      { day: 2, title: 'Drive to Rameswaram', description: 'Cross the iconic Pamban Bridge; visit Ramanathaswamy Temple corridor.' },
      { day: 3, title: '22 Teertham & Dhanushkodi', description: 'Morning sacred bath, Agniteertham, and excursion to Dhanushkodi beach.' },
      { day: 4, title: 'Transfer to Kanyakumari', description: 'Vivekananda Rock Memorial, Thiruvalluvar Statue, and ocean sunset.' },
      { day: 5, title: 'Departure', description: 'Sunrise over the three seas and drop at Trivandrum/Madurai.' },
    ],
  },
  {
    id: 'puri-konark',
    title: 'Jagannath Puri & Konark',
    enquiryLabel: 'Jagannath Puri Yatra',
    category: 'pilgrimage',
    duration: '3N / 4D',
    price: 'From ₹16,500',
    summary: 'Puri Jagannath Temple darshan, Konark Sun Temple heritage tour, and Chilika Lake.',
    bestSeason: 'Oct – Mar',
    hotelTier: '4-Star Beachfront Hotel near Golden Beach',
    inclusions: [
      'Dedicated panda guidance for Jagannath Temple darshan',
      'Private AC vehicle ex-Bhubaneswar',
      'Chilika Lake boat ride at Satpada',
      'Daily pure vegetarian breakfast & dinner',
    ],
    exclusions: ['Airfare / rail tickets', 'Mahaprasad & personal donations', 'Camera fees'],
    itinerary: [
      { day: 1, title: 'Bhubaneswar to Puri', description: 'Visit Lingaraj Temple en route; evening darshan at Jagannath Puri.' },
      { day: 2, title: 'Konark Sun Temple', description: 'Explore the 13th-century UNESCO chariot temple and Chandrabhaga Beach.' },
      { day: 3, title: 'Chilika Lake Lagoon', description: 'Boat excursion to spot Irrawaddy dolphins and Alarnath Temple.' },
      { day: 4, title: 'Departure via Bhubaneswar', description: 'Pipili applique village stop and airport transfer.' },
    ],
  },
  {
    id: 'jyotirlinga-ashtavinayak',
    title: '12 Jyotirlinga & Ashtavinayak',
    enquiryLabel: '12 Jyotirlinga / Ashtavinayak Yatra',
    category: 'pilgrimage',
    duration: 'Custom Circuits',
    price: 'Tailored Quote',
    summary: 'Complete 12 Jyotirlinga flight-connected circuit & curated weekend Maharashtra Ashtavinayak darshan.',
    bestSeason: 'Year-round',
    hotelTier: 'Senior-Comfortable 3★/4★ Vegetarian Hotels',
    inclusions: [
      'Customizable circuit (weekend Ashtavinayak or full 12 Jyotirlinga)',
      'Dedicated tour escort for senior citizen comfort',
      'Coordinated darshan slots & clean rest stops',
      'All pure vegetarian sattvic meals on group tours',
    ],
    exclusions: ['Airfare unless specified in fixed departure', 'Personal offerings', 'Wheelchair charges'],
    itinerary: [
      { day: 1, title: 'Maharashtra Circuit Start', description: 'Trimbakeshwar, Bhimashankar, and Grishneshwar (Ellora).' },
      { day: 2, title: 'Gujarat & MP Jyotirlingas', description: 'Somnath, Nageshwar, Mahakaleshwar (Ujjain), and Omkareshwar.' },
      { day: 3, title: 'Himalayan & Eastern Shrines', description: 'Kedarnath, Kashi Vishwanath, and Baidyanath Dham.' },
      { day: 4, title: 'Southern Shrines', description: 'Mallikarjuna (Srisailam) and Ramanathaswamy (Rameswaram).' },
    ],
  },
];

export const GROUP_TOURS: TourPackage[] = [
  {
    id: 'group-rajasthan',
    title: 'Rajasthan Heritage Group Tour',
    enquiryLabel: 'Group Tour: Rajasthan (14 Feb 2027)',
    category: 'group',
    departureDate: '14 Feb 2027',
    seatsStatus: '6 Seats Left',
    duration: '7 Nights / 8 Days',
    price: '₹34,500 / person',
    summary: '7 Nights / 8 Days • Ex-Mumbai & Delhi • All meals & heritage stays included.',
    bestSeason: 'Fixed Departure',
    hotelTier: '4-Star Heritage Hotels & Luxury Desert Camp',
    inclusions: [
      'Dedicated Hindi/English/Marathi-speaking Indian tour manager',
      'All breakfasts, lunches & dinners (pure veg options)',
      'AC luxury coach sightseeing & monument entries',
      'Jaisalmer cultural gala evening & camel ride',
    ],
    exclusions: ['Flights / train tickets to Jaipur', 'GST 5%', 'Personal tips & laundry'],
    itinerary: [
      { day: 1, title: 'Arrival in Jaipur', description: 'Group welcome dinner and evening orientation.' },
      { day: 2, title: 'Jaipur Forts & Bazaars', description: 'Amber Fort, City Palace, Hawa Mahal, and Johari Bazaar.' },
      { day: 3, title: 'Pushkar to Jodhpur', description: 'Holy Pushkar Lake and Brahma Temple before reaching Jodhpur.' },
      { day: 4, title: 'Jodhpur Blue City', description: 'Mehrangarh Fort, Umaid Bhawan museum, and clock tower market.' },
      { day: 5, title: 'Jaisalmer Golden Fort', description: 'Haveli tour and luxury Sam Sand Dunes camp night.' },
      { day: 6, title: 'Travel to Udaipur', description: 'Scenic drive with comfort breaks to the Lake City.' },
      { day: 7, title: 'Udaipur Palaces & Boat Ride', description: 'City Palace, Jagdish Temple, and Lake Pichola group boat ride.' },
      { day: 8, title: 'Departure', description: 'Breakfast and group drop at Udaipur airport/station.' },
    ],
  },
  {
    id: 'group-dubai',
    title: 'Dubai & Abu Dhabi Fixed Departure',
    enquiryLabel: 'Group Tour: Dubai (08 Mar 2027)',
    category: 'group',
    departureDate: '08 Mar 2027',
    seatsStatus: '4 Seats Left',
    duration: '5 Nights / 6 Days',
    price: '₹72,999 / person',
    summary: '5 Nights / 6 Days • Return flights, UAE visa, Burj Khalifa & Desert Safari.',
    bestSeason: 'Fixed Departure',
    hotelTier: '4-Star Deluxe Central Dubai Hotel',
    inclusions: [
      'Return economy flights ex-Mumbai',
      'UAE single-entry tourist visa & travel insurance',
      'Daily breakfast & Indian restaurant dinners',
      'Burj Khalifa 124th floor, Desert Safari & Abu Dhabi Grand Mosque',
    ],
    exclusions: ['TCS as applicable', 'Tourism Dirham fee', 'Optional theme park upgrades'],
    itinerary: [
      { day: 1, title: 'Fly to Dubai & Dhow Cruise', description: 'Group arrival, hotel check-in, and welcome Marina cruise dinner.' },
      { day: 2, title: 'Dubai Highlights & Burj Khalifa', description: 'Miracle Garden, Palm Jumeirah photo stop, and evening fountain show.' },
      { day: 3, title: 'Desert Safari Adventure', description: 'Morning leisure mall visit; afternoon dune bashing and BBQ show.' },
      { day: 4, title: 'Abu Dhabi Excursion', description: 'Grand Mosque, BAPS Hindu Mandir, and Yas Island drive.' },
      { day: 5, title: 'Global Village & Shopping', description: 'Free morning followed by Global Village cultural pavilions.' },
      { day: 6, title: 'Fly Back to India', description: 'Airport transfer for your return flight home.' },
    ],
  },
  {
    id: 'group-kashmir',
    title: 'Kashmir Spring Blossom Tour',
    enquiryLabel: 'Group Tour: Kashmir Spring (22 Apr 2027)',
    category: 'group',
    departureDate: '22 Apr 2027',
    seatsStatus: 'Open',
    duration: '6 Nights / 7 Days',
    price: '₹36,999 / person',
    summary: '6 Nights / 7 Days • Tulip Garden, Dal Lake houseboat, Gulmarg & Pahalgam.',
    bestSeason: 'Fixed Departure',
    hotelTier: '4-Star Deluxe Hotels & Srinagar Houseboat',
    inclusions: [
      'Asia’s largest Indira Gandhi Tulip Garden entry',
      'All breakfasts & dinners + 1-hour Dal Lake shikara ride',
      'Dedicated PR World Holidays tour manager',
      'AC coach/Tempo Traveller throughout Kashmir',
    ],
    exclusions: ['Airfare to/from Srinagar', 'Gulmarg Gondola tickets', 'Pony rides'],
    itinerary: [
      { day: 1, title: 'Arrive Srinagar', description: 'Check into your Dal Lake houseboat with Kahwa welcome.' },
      { day: 2, title: 'Tulip Garden & Mughal Gardens', description: 'Peak spring blooms across Nishat, Shalimar, and Tulip terraces.' },
      { day: 3, title: 'Sonamarg Excursion', description: 'Scenic snow-capped vistas and Lidder-style glacial streams.' },
      { day: 4, title: 'Gulmarg Meadows', description: 'Optional Gondola ride to Apharwat peak snowline.' },
      { day: 5, title: 'Pahalgam Scenic Drive', description: 'Saffron fields and riverfront hotel stay.' },
      { day: 6, title: 'Betaab & Aru Valley', description: 'Picturesque valley walks and group farewell dinner.' },
      { day: 7, title: 'Departure from Srinagar', description: 'Airport transfer with unforgettable spring memories.' },
    ],
  },
];
