import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState, useEffect } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert,
  RefreshControl
} from 'react-native';
import EventCard from '../components/EventCard';
import FestivalCard from '../components/FestivalCard';
import SideDrawer from '../components/SideDrawer';
import { mockApiService, EventData, CategoryData, CityData } from '../services/mockApiService';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.6;
const CARD_HEIGHT = 485;
const SPACING = 40;

// Dynamic data will be loaded from API

// Comment out EventCard and NearYouCard components
/*
const EventCard = ({ event }) => (
  <View style={styles.eventCard}>
    <LinearGradient
      colors={event.gradientColors}
      style={styles.cardGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.titleContainer}>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventSubtitle}>{event.subtitle}</Text>
      </View>
      
      <View style={styles.imageContainer}>
        <Image source={{ uri: event.image }} style={styles.artistImage} />
      </View>
      
      <View style={styles.locationBadge}>
        <Text style={styles.locationText}>{event.location}</Text>
      </View>
    </LinearGradient>
    
    <View style={styles.bottomSection}>
      <View style={styles.metaContainer}>
        <View style={styles.timeContainer}>
          <Text style={styles.timeIcon}>⏱</Text>
          <Text style={styles.timeText}>{event.time}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingIcon}>⭐</Text>
          <Text style={styles.ratingText}>{event.rating}</Text>
        </View>
      </View>
      
      <Text style={styles.eventType}>{event.type}</Text>
      
      <View style={styles.tagsContainer}>
        {event.tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.bookButton}>
        <Text style={styles.bookButtonText}>BOOK NOW ₹{event.price}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const NearYouCard = ({ event }) => (
  <View style={styles.nearYouCard}>
    <LinearGradient
      colors={event.gradientColors}
      style={styles.nearYouGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={styles.nearYouTitle}>{event.title} {event.subtitle}</Text>
      <Text style={styles.nearYouSubtitle}>{event.location}</Text>
      <Text style={styles.nearYouPrice}>₹{event.price}</Text>
      
      <View style={styles.cityLabelContainer}>
        <Text style={styles.cityLabel}>{event.location}</Text>
      </View>
    </LinearGradient>
  </View>
);
*/

export default function EventDiscoveryScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('CONCERTS');
  const [searchText, setSearchText] = useState('');
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [events, setEvents] = useState<EventData[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [cities, setCities] = useState<CityData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load events, categories, and cities in parallel
      const [eventsResult, categoriesResult, citiesResult] = await Promise.all([
        mockApiService.getEvents(),
        mockApiService.getCategories(),
        mockApiService.getCities()
      ]);

      // Set events data
      if (eventsResult.success && eventsResult.data) {
        setEvents(eventsResult.data);
      } else {
        console.warn('Failed to load events from API, using fallback data');
        setEvents(mockApiService.getFallbackEvents());
      }

      // Set categories data
      if (categoriesResult.success && categoriesResult.data) {
        setCategories(categoriesResult.data);
      } else {
        console.warn('Failed to load categories from API, using fallback data');
        setCategories(mockApiService.getFallbackCategories());
      }

      // Set cities data
      if (citiesResult.success && citiesResult.data) {
        setCities(citiesResult.data);
      } else {
        console.warn('Failed to load cities from API, using fallback data');
        setCities(mockApiService.getFallbackCities());
      }

    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Error', 'Failed to load events data');
      
      // Use fallback data
      setEvents(mockApiService.getFallbackEvents());
      setCategories(mockApiService.getFallbackCategories());
      setCities(mockApiService.getFallbackCities());
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleSearch = async (query: string) => {
    if (query.trim() === '') {
      await loadData();
      return;
    }

    try {
      const result = await mockApiService.searchEvents(query);
      if (result.success && result.data) {
        setEvents(result.data);
      } else {
        console.warn('Search failed, showing all events');
        await loadData();
      }
    } catch (error) {
      console.error('Search error:', error);
      await loadData();
    }
  };

  const handleCategoryChange = async (category: string) => {
    setSelectedCategory(category);
    
    try {
      const result = await mockApiService.getEventsByCategory(category);
      if (result.success && result.data) {
        setEvents(result.data);
      } else {
        console.warn('Failed to filter by category, showing all events');
        await loadData();
      }
    } catch (error) {
      console.error('Category filter error:', error);
      await loadData();
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00F0B2" />
          <Text style={styles.loadingText}>Loading events...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => {
            console.log('Menu button pressed in ForYouCard');
            setIsDrawerVisible(true);
          }}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        
        {/* <View style={styles.locationContainer}>
          <Image source={require('@/assets/images/navigate.png')} style={styles.headerNavigateIcon} />
          <View>
            <Text style={styles.locationTitle}>Block</Text>
            <Text style={styles.locationSubtitle}>Lorem ipsum lorem ipsum, lorem</Text>
          </View>
        </View> */}

        {/* <TouchableOpacity style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity> */}
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Image source={require('@/assets/images/Group.png')} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search events..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={(text) => {
            setSearchText(text);
            handleSearch(text);
          }}
        />
        <TouchableOpacity style={styles.searchClear}>
          <Text style={styles.searchClearText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoryStripContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryStrip}>
          {categories.map((category) => (
            <TouchableOpacity 
              key={category.id}
              style={[
                styles.categoryItem,
                selectedCategory === category.name && styles.categoryItemActive
              ]}
              onPress={() => handleCategoryChange(category.name)}
            >
              <Text style={styles.categoryIconText}>{category.icon}</Text>
              <Text style={[
                styles.categoryLabel,
                selectedCategory === category.name && styles.categoryLabelActive
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* For You Section */}
        <Text style={styles.sectionTitle}>For you</Text>
        <Animated.ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 4 }}
          contentContainerStyle={{
            paddingLeft: (width - CARD_WIDTH) / 2 - 40,
            paddingRight: (width - CARD_WIDTH) / 2 + 40,
          }}
          snapToInterval={CARD_WIDTH + SPACING}
          decelerationRate={0}
          scrollEventThrottle={16}
          pagingEnabled
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
        >
          {events.map((event, idx) => {
            const inputRange = [
              (idx - 1) * (CARD_WIDTH + SPACING),
              idx * (CARD_WIDTH + SPACING),
              (idx + 1) * (CARD_WIDTH + SPACING),
            ];
            const scale = scrollX.interpolate({
              inputRange,
              outputRange: [0.85, 1, 0.85],
              extrapolate: 'clamp',
            });
            const height = scrollX.interpolate({
              inputRange,
              outputRange: [CARD_HEIGHT * 0.8, CARD_HEIGHT, CARD_HEIGHT * 0.8],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={event.id}
                style={{
                  transform: [{ scale }],
                  marginRight: idx === events.length - 1 ? 0 : SPACING,
                  width: CARD_WIDTH,
                  height: height,
                }}
              >
                <LinearGradient
                  colors={event.gradientColors as [string, string]}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={{ borderRadius: 50.67, flex: 1 }}
                >
                  <EventCard event={event} />
                </LinearGradient>
              </Animated.View>
            );
          })}
        </Animated.ScrollView>
        
        {/* Near You Section */}
        <Text style={styles.sectionTitle}>Near you</Text>
        <View style={{ alignItems: 'flex-start', marginLeft: 8 }}>
          <FestivalCard />
        </View>
      </ScrollView>

      {/* Side Drawer */}
      <SideDrawer 
        isVisible={isDrawerVisible} 
        onClose={() => setIsDrawerVisible(false)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
  },
  menuButton: {
    position: 'absolute',
    left: 16,
    top: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginTop: 10,
  },
  menuIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerNavigateIcon: {
    width: 20.25,
    height: 25.92,
    resizeMode: 'contain',
    marginRight: 8,
  },
  locationTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Ruda-Regular',
  },
  locationSubtitle: {
    color: '#7C7C7C',
    fontSize: 12,
    width: 266.24,
    height: 22,
    marginTop: 0,
    fontFamily: 'Ruda-Regular',
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 18,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#303030',
    borderRadius: 12,
    paddingHorizontal: 8,
    marginTop: 20,
    marginBottom: 6,
    marginHorizontal: 16,
  },
  searchIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 0,
  },
  searchInput: {
    backgroundColor: '#303030',
    color: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    flex: 1,
  },
  searchClear: {
    padding: 4,
  },
  searchClearText: {
    color: '#888',
    fontSize: 14,
  },
  categoryStripContainer: {
    marginTop: 18,
    marginBottom: 8,
    paddingLeft: 16,
  },
  categoryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#252525',
    borderRadius: 38,
    minWidth: 150,
    height: 52,
    paddingHorizontal: 12,
  },
  categoryIcon: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
    marginRight: 8,
  },
  categoryLabel: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 12,
    letterSpacing: 0.5,
    textAlignVertical: 'center',
    fontFamily: 'Ruda-Regular',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 8,
    fontFamily: 'Ruda-Regular',
  },
  eventsScroll: {
    marginBottom: 32,
  },
  // Event Card Styles
  eventCard: {
    width: width * 0.75,
    maxWidth: 320,
    marginRight: 16,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  cardGradient: {
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: 48,
  },
  eventSubtitle: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    lineHeight: 48,
    marginTop: -5,
  },
  imageContainer: {
    width: 180,
    height: 220,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
  },
  artistImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  locationBadge: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  locationText: {
    color: '#1976D2',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bottomSection: {
    backgroundColor: '#000',
    paddingTop: 20,
    paddingBottom: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    gap: 30,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  timeText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingIcon: {
    color: '#FFD700',
    fontSize: 16,
    marginRight: 5,
  },
  ratingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  eventType: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 15,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  tag: {
    backgroundColor: '#222',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  tagText: {
    color: '#888',
    fontSize: 11,
    fontWeight: '500',
  },
  bookButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 35,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#444',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  // Near You Card Styles
  nearYouScroll: {
    marginBottom: 32,
  },
  nearYouCard: {
    width: 200,
    height: 120,
    marginRight: 16,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  nearYouGradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  nearYouTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  nearYouSubtitle: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 8,
  },
  nearYouPrice: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  cityLabelContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 4,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  cityLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  // Bottom Navigation Styles
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 0,
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  navItemActive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navIcon: {
    fontSize: 24,
    color: '#666',
  },
  navIconActive: {
    fontSize: 20,
    color: '#fff',
  },
  navTextActive: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  homeIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 16,
    fontFamily: 'Ruda-Regular',
  },
  categoryItemActive: {
    backgroundColor: '#00F0B2',
  },
  categoryLabelActive: {
    color: '#000',
    fontWeight: 'bold',
  },
  categoryIconText: {
    fontSize: 20,
    marginRight: 8,
  },

});