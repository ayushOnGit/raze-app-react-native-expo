# WireMock Setup Guide for Dynamic Events Data

This guide will help you set up WireMock to provide dynamic data for the ForYou screen.

## Prerequisites

1. Java 8 or higher installed
2. WireMock standalone JAR file

## Setup Steps

### 1. Download WireMock

```bash
# Download WireMock standalone JAR
curl -O https://repo1.maven.org/maven2/com/github/tomakehurst/wiremock-jre8-standalone/2.35.0/wiremock-jre8-standalone-2.35.0.jar
```

### 2. Start WireMock Server

```bash
# Start WireMock on port 8080
java -jar wiremock-jre8-standalone-2.35.0.jar --port 8080 --global-response-templating
```

### 3. Load the Configuration

```bash
# Load the configuration file
curl -X POST http://localhost:8080/__admin/mappings --data @wiremock-config.json --header "Content-Type: application/json"
```

### 4. Verify Setup

```bash
# Test the events endpoint
curl http://localhost:8080/api/events

# Test categories endpoint
curl http://localhost:8080/api/categories

# Test cities endpoint
curl http://localhost:8080/api/cities
```

## API Endpoints

The following endpoints are configured:

- `GET /api/events` - Returns all events
- `GET /api/events?category=CONCERTS` - Filter events by category
- `GET /api/events?city=BANGALORE` - Filter events by city
- `GET /api/events/search?q=search_term` - Search events
- `GET /api/categories` - Returns all categories
- `GET /api/cities` - Returns all cities

## Configuration

The WireMock configuration is stored in `wiremock-config.json`. You can modify this file to:

1. Add more events
2. Change event data
3. Add new categories
4. Add new cities
5. Modify API responses

## Testing the Integration

1. Start WireMock server
2. Run your React Native app
3. Navigate to the ForYou screen
4. The app will automatically load data from WireMock
5. If WireMock is not available, the app will use fallback data

## Troubleshooting

### WireMock Not Starting
- Ensure Java is installed: `java -version`
- Check if port 8080 is available: `lsof -i :8080`
- Try a different port: `java -jar wiremock-jre8-standalone-2.35.0.jar --port 8081`

### API Not Responding
- Check WireMock logs for errors
- Verify the configuration was loaded: `curl http://localhost:8080/__admin/mappings`
- Test endpoints individually

### App Not Loading Data
- Check network connectivity
- Verify WireMock URL in `mockApiService.ts`
- Check console logs for API errors
- App will fallback to static data if API fails

## Customizing Data

To add more events or modify existing ones:

1. Edit `wiremock-config.json`
2. Add new event objects to the `events` array
3. Reload the configuration:
   ```bash
   curl -X POST http://localhost:8080/__admin/mappings --data @wiremock-config.json --header "Content-Type: application/json"
   ```

## Production Considerations

For production use:

1. Replace WireMock with a real API
2. Update the `WIREMOCK_BASE_URL` in `mockApiService.ts`
3. Add proper error handling and retry logic
4. Implement caching strategies
5. Add authentication if required
