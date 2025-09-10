// Mock API Service for WireMock Integration
// This service will be used to fetch dynamic event data from WireMock

export interface EventData {
  id: number;
  title: string;
  subtitle: string;
  location: string;
  time: string;
  rating: number;
  price: number;
  type: string;
  image: string;
  tags: string[];
  gradientColors: string[];
  description?: string;
  date?: string;
  venue?: string;
  capacity?: number;
  sold?: number;
}

export interface CategoryData {
  id: number;
  name: string;
  icon: string;
  count: number;
}

export interface CityData {
  id: number;
  name: string;
  code: string;
  eventCount: number;
}

// WireMock API Configuration
const WIREMOCK_BASE_URL = 'http://localhost:8080'; // Update this to your WireMock server URL

class MockApiService {
  private baseUrl: string;

  constructor(baseUrl: string = WIREMOCK_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  // Fetch all events
  async getEvents(): Promise<{ success: boolean; data?: EventData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/events`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.events || data };
    } catch (error) {
      console.error('Error fetching events:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch events' 
      };
    }
  }

  // Fetch events by category
  async getEventsByCategory(category: string): Promise<{ success: boolean; data?: EventData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/events?category=${category}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.events || data };
    } catch (error) {
      console.error('Error fetching events by category:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch events by category' 
      };
    }
  }

  // Fetch events by city
  async getEventsByCity(city: string): Promise<{ success: boolean; data?: EventData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/events?city=${city}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.events || data };
    } catch (error) {
      console.error('Error fetching events by city:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch events by city' 
      };
    }
  }

  // Search events
  async searchEvents(query: string): Promise<{ success: boolean; data?: EventData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/events/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.events || data };
    } catch (error) {
      console.error('Error searching events:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to search events' 
      };
    }
  }

  // Fetch categories
  async getCategories(): Promise<{ success: boolean; data?: CategoryData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/categories`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.categories || data };
    } catch (error) {
      console.error('Error fetching categories:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch categories' 
      };
    }
  }

  // Fetch cities
  async getCities(): Promise<{ success: boolean; data?: CityData[]; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/api/cities`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data: data.cities || data };
    } catch (error) {
      console.error('Error fetching cities:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch cities' 
      };
    }
  }

  // Fallback data when WireMock is not available
  getFallbackEvents(): EventData[] {
    return [
      {
        id: 1,
        title: 'SAMAY',
        subtitle: 'RAINA',
        location: 'BANGALORE',
        time: '2h 20m',
        rating: 9.1,
        price: 399,
        type: 'STAND-UP',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=500&q=80',
        tags: ['Comedy', 'Open Mic', 'Theater'],
        gradientColors: ['#FF6B6B', '#4ECDC4'],
        description: 'Stand-up comedy show by Samay Raina',
        date: '2024-02-15',
        venue: 'Bangalore Convention Center',
        capacity: 500,
        sold: 350
      },
      {
        id: 2,
        title: 'ZAKIR',
        subtitle: 'KHAN',
        location: 'MUMBAI',
        time: '3h 45m',
        rating: 8.8,
        price: 1500,
        type: 'FESTIVAL',
        image: 'https://m.media-amazon.com/images/S/pv-target-images/344ceeb650782215379688296cbace66710f125167e7ea40e59fdbcd7840646e.jpg',
        tags: ['Music', 'Festival', 'Live'],
        gradientColors: ['#667eea', '#764ba2'],
        description: 'Music festival featuring Zakir Khan',
        date: '2024-02-20',
        venue: 'Mumbai Arena',
        capacity: 1000,
        sold: 750
      },
      {
        id: 3,
        title: 'BISWA',
        subtitle: 'KALYAN',
        location: 'DELHI',
        time: '2h 30m',
        rating: 9.3,
        price: 799,
        type: 'CONCERT',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4X7JmNIStNVAizJl8HHdjoorZsKdp0lPqaA&s',
        tags: ['Comedy', 'Concert', 'Live'],
        gradientColors: ['#f093fb', '#f5576c'],
        description: 'Comedy concert by Biswa Kalyan',
        date: '2024-02-25',
        venue: 'Delhi Stadium',
        capacity: 800,
        sold: 600
      }
    ];
  }

  getFallbackCategories(): CategoryData[] {
    return [
      { id: 1, name: 'CONCERTS', icon: '🎵', count: 12 },
      { id: 2, name: 'OPEN MIC', icon: '🎤', count: 8 },
      { id: 3, name: 'FESTIVALS', icon: '🎪', count: 5 },
      { id: 4, name: 'MOVIES', icon: '🎬', count: 15 }
    ];
  }

  getFallbackCities(): CityData[] {
    return [
      { id: 1, name: 'Bangalore', code: 'BLR', eventCount: 25 },
      { id: 2, name: 'Mumbai', code: 'MUM', eventCount: 30 },
      { id: 3, name: 'Delhi', code: 'DEL', eventCount: 20 },
      { id: 4, name: 'Chennai', code: 'CHN', eventCount: 15 }
    ];
  }
}

export const mockApiService = new MockApiService();
export default mockApiService;
