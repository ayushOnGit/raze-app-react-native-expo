// Mock data for different event types and their details

export interface EventDetails {
  id: number;
  title: string;
  subtitle: string;
  type: string;
  image: any; // For local images
  imageUrl?: string; // For external URLs
  description: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  price: number;
  rating: number;
  interested: number;
  artists: Array<{
    name: string;
    image: any;
  }>;
  languages: string[];
  itinerary: string;
  highlights: string[];
  terms: string;
  gallery: Array<{
    id: number;
    image: any;
  }>;
  playlist: Array<{
    id: number;
    title: string;
    duration: string;
  }>;
  cities: Array<{
    name: string;
    date: string;
  }>;
}

// Mock data for different event types
export const eventDetailsData: { [key: string]: EventDetails } = {
  'SAMAY_STANDUP': {
    id: 1,
    title: 'SAMAY RAINA',
    subtitle: 'Stand-up Comedy | Open Mic | Theater',
    type: 'STAND-UP',
    image: require('../assets/images/samay.png'),
    description: 'Join Samay Raina for an evening of hilarious stand-up comedy that will leave you in splits. Known for his witty observations and relatable humor, Samay brings his unique perspective on life, relationships, and everything in between. This intimate show promises an unforgettable night of laughter and entertainment.',
    date: 'Sat, 22 March, 2025',
    time: '8:00 PM onwards',
    venue: 'Bangalore Comedy Club',
    location: 'Bangalore, Karnataka',
    price: 399,
    rating: 9.1,
    interested: 12500,
    artists: [
      { name: 'Samay Raina', image: require('../assets/images/samay.png') },
      { name: 'Opening Act', image: require('../assets/images/boy.png') }
    ],
    languages: ['Hindi', 'English'],
    itinerary: 'Doors open at 7:30 PM | Show starts at 8:00 PM | Intermission at 9:15 PM | Show ends at 10:30 PM',
    highlights: [
      'Intimate venue for better interaction',
      'Meet & greet after the show',
      'Comedy merchandise available',
      'Food and beverages available'
    ],
    terms: 'No refunds within 24 hours of the event. Age restriction: 16+. Valid ID required.',
    gallery: [
      { id: 1, image: require('../assets/images/concert1.png') },
      { id: 2, image: require('../assets/images/boy.png') },
      { id: 3, image: require('../assets/images/girl.png') }
    ],
    playlist: [
      { id: 1, title: 'Opening Set', duration: '15 min' },
      { id: 2, title: 'Main Performance', duration: '60 min' },
      { id: 3, title: 'Q&A Session', duration: '15 min' }
    ],
    cities: [
      { name: 'Bangalore', date: 'March 22, 2025' },
      { name: 'Mumbai', date: 'March 29, 2025' },
      { name: 'Delhi', date: 'April 5, 2025' }
    ]
  },
  'ZAKIR_FESTIVAL': {
    id: 2,
    title: 'ZAKIR KHAN',
    subtitle: 'Music Festival | Live Performance | Food',
    type: 'FESTIVAL',
    image: require('../assets/images/concert1.png'), // Zakir Khan image
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Zakir_khan_2.jpg',
    description: 'Experience the magic of Zakir Khan\'s music in this spectacular festival setting. Featuring live performances, food stalls, and an amazing atmosphere. Zakir Khan brings his soulful music and engaging stage presence to create an unforgettable musical journey.',
    date: 'Sun, 30 March, 2025',
    time: '6:00 PM onwards',
    venue: 'Mumbai Arena',
    location: 'Mumbai, Maharashtra',
    price: 1500,
    rating: 8.8,
    interested: 25000,
    artists: [
      { name: 'Zakir Khan', image: require('../assets/images/concert1.png') },
      { name: 'Supporting Act', image: require('../assets/images/girl.png') }
    ],
    languages: ['Hindi', 'English', 'Urdu'],
    itinerary: 'Gates open at 5:00 PM | Food stalls open at 5:30 PM | Opening act at 6:30 PM | Main performance at 8:00 PM',
    highlights: [
      'Multiple food stalls and beverages',
      'Merchandise counters',
      'Photo booths available',
      'Free parking for all attendees'
    ],
    terms: 'No outside food or beverages allowed. Age restriction: 18+. Valid ID required for alcohol consumption.',
    gallery: [
      { id: 1, image: require('../assets/images/concert1.png') },
      { id: 2, image: require('../assets/images/boy.png') },
      { id: 3, image: require('../assets/images/girl.png') }
    ],
    playlist: [
      { id: 1, title: 'Opening Ceremony', duration: '30 min' },
      { id: 2, title: 'Supporting Act', duration: '45 min' },
      { id: 3, title: 'Main Performance', duration: '90 min' }
    ],
    cities: [
      { name: 'Mumbai', date: 'March 30, 2025' },
      { name: 'Pune', date: 'April 6, 2025' },
      { name: 'Goa', date: 'April 13, 2025' }
    ]
  },
  'BISWA_CONCERT': {
    id: 3,
    title: 'BISWA KALYAN',
    subtitle: 'Comedy Concert | Live Performance | Entertainment',
    type: 'CONCERT',
    image: require('../assets/images/girl.png'), // Biswa Kalyan image
    imageUrl: 'https://m.media-amazon.com/images/S/pv-target-images/344ceeb650782215379688296cbace66710f125167e7ea40e59fdbcd7840646e.jpg',
    description: 'Witness Biswa Kalyan\'s comedic genius in this exclusive concert. Known for his sharp wit and observational humor, Biswa delivers a performance that combines comedy with musical elements, creating a unique entertainment experience.',
    date: 'Fri, 5 April, 2025',
    time: '7:30 PM onwards',
    venue: 'Delhi Stadium',
    location: 'Delhi, NCR',
    price: 799,
    rating: 9.3,
    interested: 18000,
    artists: [
      { name: 'Biswa Kalyan', image: require('../assets/images/girl.png') },
      { name: 'Special Guest', image: require('../assets/images/boy.png') }
    ],
    languages: ['Hindi', 'English', 'Bengali'],
    itinerary: 'Doors open at 6:30 PM | Pre-show entertainment at 7:00 PM | Main show at 7:30 PM | Meet & greet at 9:30 PM',
    highlights: [
      'Interactive comedy segments',
      'Live music performances',
      'Exclusive merchandise',
      'VIP meet & greet packages available'
    ],
    terms: 'No recording allowed during the performance. Age restriction: 16+. Valid ID required.',
    gallery: [
      { id: 1, image: require('../assets/images/concert1.png') },
      { id: 2, image: require('../assets/images/boy.png') },
      { id: 3, image: require('../assets/images/girl.png') }
    ],
    playlist: [
      { id: 1, title: 'Opening Comedy', duration: '20 min' },
      { id: 2, title: 'Musical Interlude', duration: '15 min' },
      { id: 3, title: 'Main Comedy Set', duration: '75 min' }
    ],
    cities: [
      { name: 'Delhi', date: 'April 5, 2025' },
      { name: 'Kolkata', date: 'April 12, 2025' },
      { name: 'Chennai', date: 'April 19, 2025' }
    ]
  }
};

// Helper function to get event details by event data
export const getEventDetails = (event: any): EventDetails => {
  const key = `${event.title}_${event.type}`;
  return eventDetailsData[key] || eventDetailsData['SAMAY_STANDUP'];
};
