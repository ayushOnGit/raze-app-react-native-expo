# Dynamic Data Implementation for ForYou Screen

## Overview
The ForYou screen has been updated to use dynamic data from a WireMock API instead of static hardcoded data. This allows for real-time data updates and better scalability.

## Files Created/Modified

### 1. `services/mockApiService.ts` (NEW)
- **Purpose**: Service layer for API communication with WireMock
- **Features**:
  - Fetches events, categories, and cities from API
  - Handles search and filtering functionality
  - Provides fallback data when API is unavailable
  - Error handling and retry logic

### 2. `wiremock-config.json` (NEW)
- **Purpose**: WireMock server configuration
- **Contains**: Mock API endpoints and sample data
- **Endpoints**:
  - `GET /api/events` - All events
  - `GET /api/events?category=CATEGORY` - Filter by category
  - `GET /api/events?city=CITY` - Filter by city
  - `GET /api/events/search?q=QUERY` - Search events
  - `GET /api/categories` - All categories
  - `GET /api/cities` - All cities

### 3. `app/ForYouCard.tsx` (MODIFIED)
- **Changes**:
  - Removed static events array
  - Added dynamic data loading with `useEffect`
  - Implemented search functionality
  - Added category filtering
  - Added loading states and error handling
  - Added pull-to-refresh functionality
  - Updated to use dynamic categories and events

### 4. `components/EventCard.tsx` (MODIFIED)
- **Changes**:
  - Added `EventData` interface
  - Added `event` prop support
  - Updated to display dynamic event data
  - Added fallback data for backward compatibility

### 5. `WIREMOCK_SETUP.md` (NEW)
- **Purpose**: Complete setup guide for WireMock
- **Includes**: Installation, configuration, and troubleshooting

## Key Features Implemented

### 1. Dynamic Data Loading
- Events, categories, and cities are loaded from API
- Fallback to static data if API is unavailable
- Loading indicators during data fetch

### 2. Search Functionality
- Real-time search as user types
- Searches through event titles, descriptions, and tags
- Clears search to show all events

### 3. Category Filtering
- Dynamic category tabs loaded from API
- Filter events by selected category
- Visual indication of active category

### 4. Error Handling
- Graceful fallback to static data
- User-friendly error messages
- Console logging for debugging

### 5. Pull-to-Refresh
- Refresh data by pulling down on the screen
- Loading indicator during refresh

## Data Structure

### EventData Interface
```typescript
interface EventData {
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
```

### CategoryData Interface
```typescript
interface CategoryData {
  id: number;
  name: string;
  icon: string;
  count: number;
}
```

### CityData Interface
```typescript
interface CityData {
  id: number;
  name: string;
  code: string;
  eventCount: number;
}
```

## Setup Instructions

1. **Start WireMock Server**:
   ```bash
   java -jar wiremock-jre8-standalone-2.35.0.jar --port 8080 --global-response-templating
   ```

2. **Load Configuration**:
   ```bash
   curl -X POST http://localhost:8080/__admin/mappings --data @wiremock-config.json --header "Content-Type: application/json"
   ```

3. **Run the App**:
   ```bash
   npx expo start
   ```

## Testing

### With WireMock Running
- Events load from API
- Search and filtering work
- Categories are dynamic
- Real-time updates

### Without WireMock
- App uses fallback data
- All functionality still works
- No errors or crashes

## Customization

### Adding More Events
1. Edit `wiremock-config.json`
2. Add new event objects to the `events` array
3. Reload WireMock configuration

### Modifying API Endpoints
1. Update `WIREMOCK_BASE_URL` in `mockApiService.ts`
2. Modify endpoint URLs in the service methods
3. Update WireMock configuration accordingly

### Adding New Data Fields
1. Update the TypeScript interfaces
2. Add fields to WireMock configuration
3. Update component rendering logic

## Benefits

1. **Scalability**: Easy to add more events and categories
2. **Real-time Updates**: Data can be updated without app changes
3. **Testing**: Easy to test with different data sets
4. **Development**: Faster development with mock data
5. **Production Ready**: Easy to switch to real API

## Next Steps

1. Set up WireMock server
2. Test the dynamic functionality
3. Customize the mock data as needed
4. Eventually replace WireMock with real API
5. Add more advanced features like pagination, caching, etc.
