# Mock Data System for Concert Detail Page

## Overview
The concert detail page now uses a comprehensive mock data system to populate all event information dynamically. This system provides realistic data for testing and development without requiring a backend API.

## Architecture

### 1. MockEventDetailsService (`services/mockEventDetailsService.ts`)
- **Main Service**: Centralized service for managing all event details
- **Smart Matching**: Matches events by title, type, or fallback to default
- **Comprehensive Data**: Includes all necessary fields for event display
- **Search & Filter**: Built-in search and filtering capabilities

### 2. EventDetails Interface (`data/eventDetailsData.ts`)
- **Type Safety**: TypeScript interface ensuring data consistency
- **Complete Schema**: All fields needed for event display
- **Flexible Images**: Support for both local and external images

## Available Mock Events

### 1. Samay Raina (STAND-UP)
- **Type**: Comedy Show
- **Price**: ₹399
- **Venue**: Bangalore Comedy Club
- **Image**: Local `samay.png` asset
- **Features**: Intimate venue, meet & greet, merchandise

### 2. Zakir Khan (FESTIVAL)
- **Type**: Music Festival
- **Price**: ₹1500
- **Venue**: Mumbai Arena
- **Image**: External URL + local `concert1.png` fallback
- **Features**: Food stalls, merchandise, photo booths

### 3. Biswa Kalyan (CONCERT)
- **Type**: Comedy Concert
- **Price**: ₹799
- **Venue**: Delhi Stadium
- **Image**: External URL + local `girl.png` fallback
- **Features**: Interactive comedy, live music, VIP packages

## Data Flow

```
ForYouCard (Event List) 
    ↓ (clicks event card)
EventCard Component
    ↓ (passes event data)
ConcertDetailCard
    ↓ (uses mock service)
MockEventDetailsService
    ↓ (returns event details)
Dynamic Event Display
```

## Key Features

### Smart Event Matching
```typescript
// Matches by title + type
const key = `${eventData.title}_${eventData.type}`;

// Fallback to title only
const titleKey = Object.keys(mockEventDetails).find(k => 
  mockEventDetails[k].title === eventData.title
);

// Fallback to type only
const typeKey = Object.keys(mockEventDetails).find(k => 
  mockEventDetails[k].type === eventData.type
);
```

### Image Handling
- **Primary**: External URLs for realistic images
- **Fallback**: Local assets when external URLs fail
- **Error Handling**: Automatic fallback with console logging

### Comprehensive Data
Each event includes:
- Basic info (title, subtitle, type, price)
- Scheduling (date, time, venue, location)
- Content (description, artists, languages)
- Logistics (itinerary, highlights, terms)
- Media (gallery, playlist)
- Additional (cities, ratings, interested count)

## Usage Examples

### Get Event Details
```typescript
const eventData = { title: 'SAMAY', type: 'STAND-UP' };
const details = MockEventDetailsService.getEventDetails(eventData);
```

### Search Events
```typescript
const results = MockEventDetailsService.searchEvents('comedy');
```

### Get Events by Type
```typescript
const festivals = MockEventDetailsService.getEventsByType('FESTIVAL');
```

### Get Random Event
```typescript
const randomEvent = MockEventDetailsService.getRandomEvent();
```

## Benefits

1. **No Backend Required**: Complete frontend development without API dependencies
2. **Realistic Data**: Comprehensive, realistic event information
3. **Type Safety**: Full TypeScript support with interfaces
4. **Error Handling**: Robust fallback mechanisms
5. **Extensible**: Easy to add new events and data
6. **Searchable**: Built-in search and filtering
7. **Consistent**: Standardized data structure across all events

## Adding New Events

To add a new event:

1. Add event data to `mockEventDetails` object
2. Use the key format: `'EVENTNAME_TYPE'`
3. Include all required fields from `EventDetails` interface
4. Add appropriate images (local or external)
5. Test with the service methods

## Testing

The system includes comprehensive logging and a test file (`services/__tests__/mockEventDetailsService.test.ts`) to verify functionality.

## Console Logging

The system provides detailed console logs for debugging:
- Event data received
- Matching process
- Image loading success/failure
- Service method calls

This mock data system ensures the concert detail page is fully functional with realistic, comprehensive data for all event types.
