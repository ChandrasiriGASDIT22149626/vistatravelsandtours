export interface PackageLocation {
  name: string;
  duration: string;
  description: string;
  image: string;
}

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  type: string;
  locations: PackageLocation[];
  image: string;
  images: string[];
  price: string;
}

export const packages: TourPackage[] = [
  {
    id: 'A',
    name: 'Sri Lankan Express',
    duration: '3 Nights / 4 Days',
    type: 'Express',
    locations: [
      { name: 'Sigiriya', duration: '1 Night / 2 Days', description: "Explore the ancient rock fortress, breathtaking views, and rich cultural heritage of Sri Lanka's most iconic landmark.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Kandy', duration: '1 Night / 2 Days', description: "Discover the cultural capital of Sri Lanka, home to the Temple of the Tooth and beautiful hill country scenery.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Bentota', duration: '1 Night / 2 Days', description: "Relax on golden sands and enjoy thrilling water sports in this premier beach destination.", image: '/images/locations/Bentota.jpg' }
    ],
    image: '/images/locations/Bentota.jpg',
    images: ['/images/packages/A/1.jpg', '/images/packages/A/2.jpg', '/images/packages/A/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'B',
    name: 'Sri Lankan Discovery',
    duration: '7 Nights / 8 Days',
    type: 'Discovery',
    locations: [
      { name: 'Sigiriya', duration: '2 Nights / 3 Days', description: "Explore the ancient rock fortress, take a wildlife safari in Minneriya, and experience authentic village life.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Kandy', duration: '2 Nights / 3 Days', description: "Discover the cultural capital of Sri Lanka, wander through the Royal Botanical Gardens, and witness traditional dance performances.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Bentota', duration: '3 Nights / 4 Days', description: "Unwind on sun-kissed beaches, take a boat safari along the Madu River, and visit a turtle hatchery.", image: '/images/locations/Bentota.jpg' }
    ],
    image: '/images/packages/grand_classic.jpg',
    images: ['/images/packages/B/1.jpg', '/images/packages/B/2.jpg', '/images/packages/B/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'C',
    name: 'Sri Lankan Deluxe',
    duration: '14 Nights / 15 Days',
    type: 'Deluxe',
    locations: [
      { name: 'Colombo', duration: '1 Night / 2 Days', description: "Experience the vibrant blend of modern city life and colonial history in Sri Lanka's bustling capital.", image: '/images/destinations/colombo.jpg' },
      { name: 'Sigiriya', duration: '2 Nights / 3 Days', description: "Climb the majestic Lion Rock and explore the ancient ruins of the Cultural Triangle.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Kandy', duration: '2 Nights / 3 Days', description: "Immerse yourself in rich traditions, visit the sacred Temple of the Tooth, and enjoy the cool mountain climate.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Ella', duration: '2 Nights / 3 Days', description: "Travel through breathtaking tea plantations, hike to Little Adam's Peak, and marvel at the Nine Arch Bridge.", image: '/images/locations/ella.jpg' },
      { name: 'Galle', duration: '3 Nights / 4 Days', description: "Wander the cobbled streets of the historic Dutch Fort and soak in the coastal charm.", image: '/images/locations/gallee.jpg' },
      { name: 'Bentota', duration: '4 Nights / 5 Days', description: "Indulge in ultimate relaxation on pristine beaches with luxurious resorts and spa treatments.", image: '/images/locations/Bentota.jpg' }
    ],
    image: '/images/packages/classic_deluxe.jpg',
    images: ['/images/packages/C/1.jpg', '/images/packages/C/2.jpg', '/images/packages/C/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'D1',
    name: 'Sri Lankan Beach Splash (Winter)',
    duration: '14 Nights / 15 Days',
    type: 'Beach Splash',
    locations: [
      { name: 'Negombo', duration: '2 Nights / 3 Days', description: "Relax upon arrival in this historic coastal town known for its wide sandy beaches and bustling fish markets.", image: '/images/locations/negombo.webp' },
      { name: 'Mirissa', duration: '3 Nights / 4 Days', description: "Embark on thrilling whale watching tours and enjoy the laid-back, tropical vibe of the south coast.", image: '/images/destinations/mirissa.jpg' },
      { name: 'Galle', duration: '3 Nights / 4 Days', description: "Explore the UNESCO World Heritage Galle Fort and its charming boutiques and cafes.", image: '/images/locations/gallee.jpg' },
      { name: 'Hikkaduwa', duration: '3 Nights / 4 Days', description: "Snorkel among vibrant coral reefs and experience the lively beach culture.", image: '/images/locations/hikkaduwa.webp' },
      { name: 'Bentota', duration: '3 Nights / 4 Days', description: "Conclude your trip with tranquil river safaris and golden sunsets.", image: '/images/locations/Bentota.jpg' }
    ],
    image: '/images/packages/beach_splash.jpg',
    images: ['/images/packages/D1/1.jpg', '/images/packages/D1/2.jpg', '/images/packages/D1/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'D2',
    name: 'Sri Lankan Beach Splash (Summer)',
    duration: '14 Nights / 15 Days',
    type: 'Beach Splash',
    locations: [
      { name: 'Negombo', duration: '2 Nights / 3 Days', description: "Start your journey in this charming coastal town with its rich Dutch heritage.", image: '/images/locations/negombo.webp' },
      { name: 'Trincomalee', duration: '5 Nights / 6 Days', description: "Discover untouched white sand beaches, Pigeon Island snorkeling, and the historic Koneswaram Temple.", image: '/images/destinations/trincomalee.jpg' },
      { name: 'Passikudah', duration: '5 Nights / 6 Days', description: "Wade into the incredibly shallow, crystal-clear waters of this world-renowned bay.", image: '/images/locations/passikudah.jpg' },
      { name: 'Negombo', duration: '2 Nights / 3 Days', description: "Return for a relaxing departure, soaking up the final coastal sunsets.", image: '/images/locations/negombo.webp' }
    ],
    image: '/images/packages/beach_splash.jpg',
    images: ['/images/packages/D2/1.jpg', '/images/packages/D2/2.jpg', '/images/packages/D2/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'E',
    name: 'Romantic Getaway',
    duration: '7 Nights / 8 Days',
    type: 'Couples',
    locations: [
      { name: 'Sigiriya', duration: '2 Nights / 3 Days', description: "Enjoy romantic sunset views from Pidurangala Rock and explore ancient palaces.", image: '/images/locations/sigiriya.jpg' },
      { name: 'Kandy', duration: '1 Night / 2 Days', description: "Stroll hand-in-hand through the Royal Botanical Gardens in the misty hill country.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Ella', duration: '2 Nights / 3 Days', description: "Cozy up in a boutique retreat surrounded by cascading waterfalls and tea estates.", image: '/images/locations/ella.jpg' },
      { name: 'Bentota', duration: '2 Nights / 3 Days', description: "Celebrate your love with private beach dinners and serene river cruises.", image: '/images/locations/bentota.jpg' }
    ],
    image: '/images/packages/romantic_gateway.jpg',
    images: ['/images/packages/E/1.jpg', '/images/packages/E/2.jpg', '/images/packages/E/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'F',
    name: 'Sri Lankan Wildlife and Adventure',
    duration: '14 Nights / 15 Days',
    type: 'Adventure',
    locations: [
      { name: 'Sinharaja', duration: '1 Night / 2 Days', description: "Trek through the lush, biodiverse rainforest of this UNESCO World Heritage site.", image: '/images/locations/sinharaja.jpg' },
      { name: 'Mirissa', duration: '1 Night / 2 Days', description: "Set sail early for an unforgettable blue whale watching expedition.", image: '/images/destinations/mirissa.jpg' },
      { name: 'Yala', duration: '2 Nights / 3 Days', description: "Embark on thrilling jeep safaris to spot elusive leopards and sloth bears.", image: '/images/destinations/yala.jpg' },
      { name: 'Udawalawe', duration: '2 Nights / 3 Days', description: "Witness majestic herds of elephants roaming freely in their natural habitat.", image: '/images/locations/udawalawe.avif' },
      { name: 'Ella', duration: '2 Nights / 3 Days', description: "Hike the misty mountains and soar over tea estates on a thrilling zipline.", image: '/images/locations/ella.jpg' },
      { name: 'Gal Oya', duration: '2 Nights / 3 Days', description: "Experience unique boat safaris and discover the untouched wilderness of the east.", image: '/images/locations/gal-oya.jpg' },
      { name: 'Sigiriya', duration: '2 Nights / 3 Days', description: "Climb the iconic rock fortress and explore the surrounding jungles.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Negombo', duration: '2 Nights / 3 Days', description: "Relax by the coast and reflect on your epic wildlife adventure.", image: '/images/locations/negombo.webp' }
    ],
    image: '/images/packages/wildlife_and_nature.jpg',
    images: ['/images/locations/sinharaja.jpg', '/images/destinations/mirissa.jpg', '/images/locations/negombo.webp'],
    price: 'Custom'
  },
  {
    id: 'G',
    name: 'Adrenaline & Adventure',
    duration: '7 Nights / 8 Days',
    type: 'Adventure',
    locations: [
      { name: 'Negombo', duration: '1 Night / 2 Days', description: "Arrive and gear up for an action-packed journey across the island.", image: '/images/locations/negombo.webp' },
      { name: 'Kitulgala', duration: '1 Night / 2 Days', description: "Experience the rush of white-water rafting down the Kelani River.", image: '/images/locations/kitulgala.webp' },
      { name: 'Ella', duration: '2 Nights / 3 Days', description: "Conquer challenging hikes and take in panoramic views from Ella Rock.", image: '/images/locations/ella.jpg' },
      { name: 'Yala', duration: '2 Nights / 3 Days', description: "Venture into the wild on rugged jeep safaris tracking apex predators.", image: '/images/destinations/yala.jpg' },
      { name: 'Mirissa', duration: '1 Night / 2 Days', description: "Catch the waves with a surfing session on the vibrant south coast.", image: '/images/destinations/mirissa.jpg' }
    ],
    image: '/images/packages/adventure_tours.jpg',
    images: ['/images/packages/G/1.jpg', '/images/packages/G/2.jpg', '/images/packages/G/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'H',
    name: 'Hiking & Trekking',
    duration: '7 Nights / 8 Days',
    type: 'Trekking',
    locations: [
      { name: 'Sigiriya', duration: '2 Nights / 3 Days', description: "Trek through village trails and conquer the ancient rock summits.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Knuckles', duration: '1 Night / 2 Days', description: "Navigate the rugged terrain of the Knuckles Mountain Range, a hiker's paradise.", image: '/images/locations/knuckles.jpg' },
      { name: 'Nuwara Eliya', duration: '1 Night / 2 Days', description: "Trek through high-altitude plains and visit the dramatic World's End drop.", image: '/images/locations/nuwara-eliya.webp' },
      { name: 'Ella', duration: '2 Nights / 3 Days', description: "Explore the famous Nine Arch Bridge and hike to Little Adam's Peak.", image: '/images/locations/ella.jpg' },
      { name: 'Negombo', duration: '1 Night / 2 Days', description: "Rest your weary legs on the sandy shores before your departure.", image: '/images/locations/negombo.webp' }
    ],
    image: '/images/destinations/sigiriya.jpg',
    images: ['/images/packages/H/1.jpg', '/images/packages/H/2.jpg', '/images/packages/H/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'I',
    name: 'Sri Lankan Architecture Tour',
    duration: '7 Nights / 8 Days',
    type: 'Architecture',
    locations: [
      { name: 'Colombo', duration: '2 Nights / 3 Days', description: "Marvel at the blend of colonial buildings and modern Geoffrey Bawa masterpieces.", image: '/images/destinations/colombo.jpg' },
      { name: 'Kandy', duration: '1 Night / 2 Days', description: "Study the intricate Kandyan architecture and the revered Temple of the Tooth.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Nuwara Eliya', duration: '2 Nights / 3 Days', description: "Step back in time among the Tudor-style mansions of 'Little England'.", image: '/images/locations/nuwara-eliya.webp' },
      { name: 'Galle', duration: '2 Nights / 3 Days', description: "Walk the ramparts of the 17th-century Dutch Fort, a living architectural wonder.", image: '/images/locations/gallee.jpg' }
    ],
    image: '/images/destinations/colombo.jpg',
    images: ['/images/packages/I/1.jpg', '/images/packages/I/2.jpg', '/images/packages/I/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'J',
    name: 'Ramayana Trails',
    duration: '10 Nights / 11 Days',
    type: 'Trails',
    locations: [
      { name: 'Chilaw', duration: '1 Night / 2 Days', description: "Visit the Munneswaram Temple, a crucial site in the Ramayana epic.", image: '/images/locations/chilaw.jpg' },
      { name: 'Jaffna', duration: '2 Nights / 3 Days', description: "Explore the vibrant Hindu culture and ancient temples of the northern peninsula.", image: '/images/locations/jaffna.jpg' },
      { name: 'Trincomalee', duration: '2 Nights / 3 Days', description: "Pay respects at the Koneswaram Temple, perched on Swami Rock.", image: '/images/destinations/trincomalee.jpg' },
      { name: 'Sigiriya', duration: '1 Night / 2 Days', description: "Discover the ancient gardens and rock fortress linked to King Ravana.", image: '/images/destinations/sigiriya.jpg' },
      { name: 'Kandy', duration: '1 Night / 2 Days', description: "Visit the Seetha Amman Temple in the surrounding mystical hills.", image: '/images/packages/grand_classic.jpg' },
      { name: 'Nuwara Eliya', duration: '1 Night / 2 Days', description: "Explore the Ashoka Vatika, where Sita was said to be held captive.", image: '/images/locations/nuwara-eliya.webp' },
      { name: 'Ella', duration: '1 Night / 2 Days', description: "See the Ravana Falls and the legendary Ravana Caves.", image: '/images/locations/ella.jpg' },
      { name: 'Galle', duration: '2 Nights / 3 Days', description: "Discover the Rumassala hill, a piece of the Himalayas brought by Hanuman.", image: '/images/locations/gallee.jpg' },
      { name: 'Colombo', duration: '1 Night / 2 Days', description: "Conclude your spiritual journey in the bustling capital.", image: '/images/destinations/colombo.jpg' }
    ],
    image: '/images/locations/jaffna.jpg',
    images: ['/images/packages/J/1.jpg', '/images/packages/J/2.jpg', '/images/packages/J/3.jpg'],
    price: 'Custom'
  },
  {
    id: 'K',
    name: 'Ayurveda & Wellness',
    duration: '14 Nights / 15 Days',
    type: 'Wellness',
    locations: [
      { name: 'Negombo', duration: '4 Nights / 5 Days', description: "Begin your wellness journey with restorative treatments by the serene lagoon.", image: '/images/locations/negombo.webp' },
      { name: 'Bentota', duration: '5 Nights / 6 Days', description: "Rejuvenate with traditional Ayurvedic therapies, yoga, and meditation.", image: '/images/locations/Bentota.jpg' },
      { name: 'Galle', duration: '5 Nights / 6 Days', description: "Achieve ultimate peace of mind in luxury wellness retreats surrounded by nature.", image: '/images/locations/gallee.jpg' }
    ],
    image: '/images/packages/wellness_ayurvedic.jpg',
    images: ['/images/packages/K/1.jpg', '/images/packages/K/2.jpg', '/images/packages/K/3.jpg'],
    price: 'Custom'
  }
];
