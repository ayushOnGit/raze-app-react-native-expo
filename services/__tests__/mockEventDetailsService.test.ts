// Test file for MockEventDetailsService
import MockEventDetailsService from '../mockEventDetailsService';

// Test the mock data service
console.log('Testing MockEventDetailsService...');

// Test 1: Get event details for Samay Raina
const samayEvent = { title: 'SAMAY', type: 'STAND-UP' };
const samayDetails = MockEventDetailsService.getEventDetails(samayEvent);
console.log('Samay Raina details:', samayDetails.title, samayDetails.type);

// Test 2: Get event details for Zakir Khan
const zakirEvent = { title: 'ZAKIR', type: 'FESTIVAL' };
const zakirDetails = MockEventDetailsService.getEventDetails(zakirEvent);
console.log('Zakir Khan details:', zakirDetails.title, zakirDetails.type);

// Test 3: Get event details for Biswa Kalyan
const biswaEvent = { title: 'BISWA', type: 'CONCERT' };
const biswaDetails = MockEventDetailsService.getEventDetails(biswaEvent);
console.log('Biswa Kalyan details:', biswaDetails.title, biswaDetails.type);

// Test 4: Get all events
const allEvents = MockEventDetailsService.getAllEvents();
console.log('Total events available:', allEvents.length);

// Test 5: Search events
const searchResults = MockEventDetailsService.searchEvents('comedy');
console.log('Comedy search results:', searchResults.length);

console.log('MockEventDetailsService tests completed!');
