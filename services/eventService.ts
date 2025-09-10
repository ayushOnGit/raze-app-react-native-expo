import { apiService } from './apiService';

export interface EventCategory {
  category_id: number;
  name: string;
  description: string | null;
  image: string | null;
  is_top_category: boolean;
  position: number;
}

export interface EventCity {
  city_id: number;
  name: string;
  is_top_city: boolean;
}

export interface Artist {
  artist_id: number;
  name: string;
  image: string | null;
  description: string | null;
  spotify_link: string | null;
  youtube_link: string | null;
  instagram_link: string | null;
  facebook_link: string | null;
}

export interface Event {
  event_id: string;
  name: string;
  hero_image: string | null;
  position: number;
  address: string | null;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  sale_start: string;
  sale_end: string;
  is_active: boolean;
  cities: EventCity[];
  categories: EventCategory[];
  subcategories: any[];
  artists: Artist[];
  layout: any | null;
  is_featured: boolean;
  price_start: string | null;
  price_end: string | null;
  subtitle: string | null;
  highlights: string | null;
  created_at: string;
  updated_at: string;
  tac: string | null;
}

export interface EventFilters {
  category?: number;
  city?: number;
  featured?: boolean;
  search?: string;
  date_from?: string;
  date_to?: string;
  price_min?: number;
  price_max?: number;
}

export class EventService {
  private static instance: EventService;
  private cachedEvents: Event[] = [];
  private cachedCategories: EventCategory[] = [];
  private cachedCities: EventCity[] = [];
  private lastFetchTime: number = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  private constructor() {}

  public static getInstance(): EventService {
    if (!EventService.instance) {
      EventService.instance = new EventService();
    }
    return EventService.instance;
  }

  // ===== EVENTS =====

  /**
   * Get all events with optional filtering
   */
  async getEvents(filters?: EventFilters): Promise<Event[]> {
    try {
      // Check if we have recent cached data
      if (this.cachedEvents.length > 0 && this.isCacheValid()) {
        return this.filterEvents(this.cachedEvents, filters);
      }

      const events = await apiService.getEvents();
      this.cachedEvents = events;
      this.lastFetchTime = Date.now();
      
      return this.filterEvents(events, filters);
    } catch (error) {
      console.error('Error fetching events:', error);
      // Return cached data if available, even if expired
      if (this.cachedEvents.length > 0) {
        return this.filterEvents(this.cachedEvents, filters);
      }
      throw error;
    }
  }

  /**
   * Get event by ID
   */
  async getEventById(eventId: string): Promise<Event | null> {
    try {
      // Check cache first
      const cachedEvent = this.cachedEvents.find(e => e.event_id === eventId);
      if (cachedEvent) {
        return cachedEvent;
      }

      const event = await apiService.getEventById(eventId);
      
      // Add to cache
      this.cachedEvents.push(event);
      
      return event;
    } catch (error) {
      console.error('Error fetching event:', error);
      return null;
    }
  }

  /**
   * Get featured events
   */
  async getFeaturedEvents(): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      return events.filter(event => event.is_featured);
    } catch (error) {
      console.error('Error fetching featured events:', error);
      return [];
    }
  }

  /**
   * Get events by category
   */
  async getEventsByCategory(categoryId: number): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      return events.filter(event => 
        event.categories.some(cat => cat.category_id === categoryId)
      );
    } catch (error) {
      console.error('Error fetching events by category:', error);
      return [];
    }
  }

  /**
   * Get events by city
   */
  async getEventsByCity(cityId: number): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      return events.filter(event => 
        event.cities.some(city => city.city_id === cityId)
      );
    } catch (error) {
      console.error('Error fetching events by city:', error);
      return [];
    }
  }

  /**
   * Search events
   */
  async searchEvents(query: string): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      const searchTerm = query.toLowerCase();
      
      return events.filter(event => 
        event.name.toLowerCase().includes(searchTerm) ||
        event.description?.toLowerCase().includes(searchTerm) ||
        event.subtitle?.toLowerCase().includes(searchTerm) ||
        event.artists.some(artist => 
          artist.name.toLowerCase().includes(searchTerm)
        )
      );
    } catch (error) {
      console.error('Error searching events:', error);
      return [];
    }
  }

  // ===== CATEGORIES =====

  /**
   * Get all event categories
   */
  async getCategories(): Promise<EventCategory[]> {
    try {
      if (this.cachedCategories.length > 0 && this.isCacheValid()) {
        return this.cachedCategories;
      }

      const categories = await apiService.getEventCategories();
      this.cachedCategories = categories;
      this.lastFetchTime = Date.now();
      
      return categories;
    } catch (error) {
      console.error('Error fetching categories:', error);
      return this.cachedCategories;
    }
  }

  /**
   * Get top categories
   */
  async getTopCategories(): Promise<EventCategory[]> {
    try {
      const categories = await this.getCategories();
      return categories.filter(cat => cat.is_top_category);
    } catch (error) {
      console.error('Error fetching top categories:', error);
      return [];
    }
  }

  // ===== CITIES =====

  /**
   * Get all event cities
   */
  async getCities(): Promise<EventCity[]> {
    try {
      if (this.cachedCities.length > 0 && this.isCacheValid()) {
        return this.cachedCities;
      }

      const cities = await apiService.getTopCities();
      this.cachedCities = cities;
      this.lastFetchTime = Date.now();
      
      return cities;
    } catch (error) {
      console.error('Error fetching cities:', error);
      return this.cachedCities;
    }
  }

  /**
   * Get top cities
   */
  async getTopCities(): Promise<EventCity[]> {
    try {
      const cities = await this.getCities();
      return cities.filter(city => city.is_top_city);
    } catch (error) {
      console.error('Error fetching top cities:', error);
      return [];
    }
  }

  // ===== UTILITIES =====

  /**
   * Check if cache is still valid
   */
  private isCacheValid(): boolean {
    return Date.now() - this.lastFetchTime < this.CACHE_DURATION;
  }

  /**
   * Filter events based on criteria
   */
  private filterEvents(events: Event[], filters?: EventFilters): Event[] {
    if (!filters) return events;

    return events.filter(event => {
      // Category filter
      if (filters.category && !event.categories.some(cat => cat.category_id === filters.category)) {
        return false;
      }

      // City filter
      if (filters.city && !event.cities.some(city => city.city_id === filters.city)) {
        return false;
      }

      // Featured filter
      if (filters.featured !== undefined && event.is_featured !== filters.featured) {
        return false;
      }

      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const matchesSearch = 
          event.name.toLowerCase().includes(searchTerm) ||
          event.description?.toLowerCase().includes(searchTerm) ||
          event.subtitle?.toLowerCase().includes(searchTerm) ||
          event.artists.some(artist => artist.name.toLowerCase().includes(searchTerm));
        
        if (!matchesSearch) return false;
      }

      // Date filters
      if (filters.date_from && event.start_date && new Date(event.start_date) < new Date(filters.date_from)) {
        return false;
      }
      if (filters.date_to && event.start_date && new Date(event.start_date) > new Date(filters.date_to)) {
        return false;
      }

      // Price filters
      if (filters.price_min && event.price_start && parseFloat(event.price_start) < filters.price_min) {
        return false;
      }
      if (filters.price_max && event.price_end && parseFloat(event.price_end) > filters.price_max) {
        return false;
      }

      return true;
    });
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cachedEvents = [];
    this.cachedCategories = [];
    this.cachedCities = [];
    this.lastFetchTime = 0;
  }

  /**
   * Get upcoming events
   */
  async getUpcomingEvents(): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      const now = new Date();
      
      return events
        .filter(event => event.start_date && new Date(event.start_date) > now)
        .sort((a, b) => {
          if (!a.start_date || !b.start_date) return 0;
          return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
        });
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      return [];
    }
  }

  /**
   * Get events on sale
   */
  async getEventsOnSale(): Promise<Event[]> {
    try {
      const events = await this.getEvents();
      const now = new Date();
      
      return events.filter(event => {
        if (!event.is_active) return false;
        
        const saleStart = new Date(event.sale_start);
        const saleEnd = new Date(event.sale_end);
        
        return saleStart <= now && now <= saleEnd;
      });
    } catch (error) {
      console.error('Error fetching events on sale:', error);
      return [];
    }
  }
}

export default EventService;
