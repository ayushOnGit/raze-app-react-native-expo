// Enhanced mock data service for event details

import { EventDetails } from '../data/eventDetailsData';

// Mock data for different event types
const mockEventDetails: { [key: string]: EventDetails } = {
  'SAMAY_STANDUP': {
    id: 1,
    title: 'SAMAY RAINA',
    subtitle: 'Stand-up Comedy | Open Mic | Theater',
    type: 'STAND-UP',
    image: require('../assets/images/samay.png'),
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=500&q=80',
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
    image: require('../assets/images/concert1.png'),
    imageUrl: 'https://m.media-amazon.com/images/S/pv-target-images/344ceeb650782215379688296cbace66710f125167e7ea40e59fdbcd7840646e.jpg',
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
    image: require('../assets/images/girl.png'),
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4X7JmNIStNVAizJl8HHdjoorZsKdp0lPqaA&s',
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

// Default fallback event details
const defaultEventDetails: EventDetails = {
  id: 0,
  title: 'DEFAULT EVENT',
  subtitle: 'Entertainment | Live Performance',
  type: 'GENERAL',
  image: require('../assets/images/concert1.png'),
  description: 'Join us for an amazing entertainment experience featuring live performances, great music, and unforgettable moments. This event promises to be a memorable experience for all attendees.',
  date: 'TBD',
  time: 'TBD',
  venue: 'TBD',
  location: 'TBD',
  price: 500,
  rating: 8.0,
  interested: 1000,
  artists: [
    { name: 'Main Artist', image: require('../assets/images/boy.png') }
  ],
  languages: ['English'],
  itinerary: 'Details to be announced',
  highlights: [
    'Live performance',
    'Great atmosphere',
    'Memorable experience'
  ],
  terms: 'Standard terms and conditions apply.',
  gallery: [
    { id: 1, image: require('../assets/images/concert1.png') }
  ],
  playlist: [
    { id: 1, title: 'Main Performance', duration: '60 min' }
  ],
  cities: [
    { name: 'TBD', date: 'TBD' }
  ]
};

// Enhanced mock data service
export class MockEventDetailsService {
  // Get event details by event data
  static getEventDetails(eventData: any): EventDetails {
    if (!eventData) {
      console.log('No event data provided, using default');
      return defaultEventDetails;
    }

    // Try to match by title and type
    const key = `${eventData.title}_${eventData.type}`;
    console.log('Looking for event details with key:', key);
    
    if (mockEventDetails[key]) {
      console.log('Found matching event details:', key);
      return mockEventDetails[key];
    }

    // Try to match by title only
    const titleKey = Object.keys(mockEventDetails).find(k => 
      mockEventDetails[k].title === eventData.title
    );
    
    if (titleKey) {
      console.log('Found event by title:', titleKey);
      return mockEventDetails[titleKey];
    }

    // Try to match by type only
    const typeKey = Object.keys(mockEventDetails).find(k => 
      mockEventDetails[k].type === eventData.type
    );
    
    if (typeKey) {
      console.log('Found event by type:', typeKey);
      return mockEventDetails[typeKey];
    }

    console.log('No matching event found, using default');
    return defaultEventDetails;
  }

  // Get all available events
  static getAllEvents(): EventDetails[] {
    return Object.values(mockEventDetails);
  }

  // Get events by type
  static getEventsByType(type: string): EventDetails[] {
    return Object.values(mockEventDetails).filter(event => event.type === type);
  }

  // Get random event
  static getRandomEvent(): EventDetails {
    const events = Object.values(mockEventDetails);
    const randomIndex = Math.floor(Math.random() * events.length);
    return events[randomIndex];
  }

  // Search events
  static searchEvents(query: string): EventDetails[] {
    const lowerQuery = query.toLowerCase();
    return Object.values(mockEventDetails).filter(event => 
      event.title.toLowerCase().includes(lowerQuery) ||
      event.subtitle.toLowerCase().includes(lowerQuery) ||
      event.description.toLowerCase().includes(lowerQuery) ||
      event.venue.toLowerCase().includes(lowerQuery) ||
      event.location.toLowerCase().includes(lowerQuery)
    );
  }
}

// Export the service instance
export default MockEventDetailsService;
