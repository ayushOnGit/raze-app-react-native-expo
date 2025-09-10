import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import MoreInfoCard from '../components/MoreInfoCard';
import { EventDetails } from '../data/eventDetailsData';
import MockEventDetailsService from '../services/mockEventDetailsService';

const screenWidth = Dimensions.get('window').width;

function AboutSection({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <View>
      <Text
        style={{ color: '#B0B0B0', fontSize: 16, fontFamily: 'Ruda-Regular' }}
        numberOfLines={expanded ? undefined : 3}
        ellipsizeMode="tail"
      >
        {description}
      </Text>
      <TouchableOpacity onPress={() => setExpanded((e) => !e)}>
        <Text style={{ color: '#3479FF', fontSize: 16, fontFamily: 'Ruda-Regular', marginTop: 4 }}>
          {expanded ? 'Read Less' : 'Read More'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function LanguageCard({ languages }: { languages: string[] }) {
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#181C17',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      width: 380,
      height: 72.41,
      paddingLeft: 20.36,
      paddingRight: 16.97,
      paddingTop: 11.31,
      paddingBottom: 11.31,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      gap: 11.21,
    }}>
      <View style={{
        backgroundColor: '#10130F',
        borderRadius: 6.79,
        width: 49,
        height: 49,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 11.31,
        paddingRight: 11.31,
        paddingTop: 11.31,
        paddingBottom: 6.79,
      }}>
        <Image
          source={require('../assets/images/language-1.png')}
          style={{ width: 18.86, height: 20.74, resizeMode: 'contain' }}
        />
      </View>
      <View style={{ flex: 1, marginLeft: 11.21 }}>
        <Text style={{ color: '#B0B0B0', fontSize: 12, fontFamily: 'Ruda-Regular', opacity: 0.9 }}>Language</Text>
        <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginTop: -2, opacity: 0.9 }}>
          {languages.join(', ')}
        </Text>
      </View>
    </View>
  );
}

function ItineraryCard({ itinerary }: { itinerary: string }) {
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#181C17',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#3D3D3D',
      width: 380,
      height: 72.41,
      paddingLeft: 20.36,
      paddingRight: 16.97,
      paddingTop: 11.31,
      paddingBottom: 11.31,
      marginBottom: 4,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      gap: 11.21,
    }}>
      <View style={{
        backgroundColor: '#10130F',
        borderRadius: 6.79,
        width: 49,
        height: 49,
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 11.31,
        paddingRight: 11.31,
        paddingTop: 11.31,
        paddingBottom: 6.79,
      }}>
        <Image
          source={require('../assets/images/carbon_time.png')}
          style={{ width: 18.86, height: 20.74, resizeMode: 'contain', tintColor: '#fff' }}
        />
      </View>
      <View style={{ flex: 1, marginLeft: 11.21 }}>
        <Text style={{ color: '#B0B0B0', fontSize: 12, fontFamily: 'Ruda-Regular', opacity: 0.9 }}>Itinerary</Text>
        <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginTop: -2, opacity: 0.9 }}>
          {itinerary}
        </Text>
      </View>
      <Image
        source={require('../assets/images/arrow-down.png')}
        style={{ width: 24, height: 24, tintColor: '#fff', resizeMode: 'contain', marginLeft: 11.31 }}
      />
    </View>
  );
}

function CitiesSection() {
  const cities = ['Bangalore', 'Mumbai', 'Gujrat', 'Delhi'];
  return (
    <View style={{ width: 380, marginTop: 24 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginBottom: 12, opacity: 0.9, letterSpacing: 0 }}>Cities</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingRight: 8 }}>
        {cities.map(city => (
          <View
            key={city}
            style={{
              borderWidth: 1,
              borderColor: '#3D3D3D',
              borderRadius: 3.39,
              paddingLeft: 22,
              paddingRight: 22,
              paddingTop: 13,
              paddingBottom: 13,
              marginRight: 0,
              justifyContent: 'center',
              alignItems: 'center',
              minWidth: 80,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontFamily: 'Ruda-Regular', opacity: 0.9, letterSpacing: 0 }}>{city}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function GallerySection() {
  // Use local assets for gallery images
  return (
    <View style={{ marginTop: 32, paddingLeft: 20 }}>
      <Text style={{ color: '#fff', fontSize: 20, fontFamily: 'Ruda-Regular', marginBottom: 12 }}>Gallery</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingRight: 24 }}>
        {/* Left large image */}
        <Image
          source={require('../assets/images/gallary-image1.png')}
          style={{ width: 141.17, height: 193.66, borderRadius: 9.05 }}
        />
        {/* Middle column: 2 stacked images */}
        <View style={{ flexDirection: 'column', gap: 12 }}>
          <Image
            source={require('../assets/images/gallary-image2.png')}
            style={{ width: 136.89, height: 94.7, borderRadius: 9.05 }}
          />
          <Image
            source={require('../assets/images/gallary-image3.png')}
            style={{ width: 136.89, height: 94.7, borderRadius: 9.05 }}
          />
        </View>
        {/* Right large image */}
        <Image
          source={require('../assets/images/gallary-image4.png')}
          style={{ width: 141.17, height: 193.66, borderRadius: 9.05 }}
        />
      </ScrollView>
    </View>
  );
}

function PlaylistSection() {
  return (
    <View style={{ marginTop: 32, paddingHorizontal: 20 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginBottom: 12 }}>Playlist</Text>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'transparent',
        borderRadius: 7.92,
        borderWidth: 0.5,
        borderColor: '#3D3D3D',
        width: '100%',
        paddingLeft: 20,
        paddingRight: 20,
        paddingTop: 11,
        paddingBottom: 11,
        justifyContent: 'space-between',
      }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginBottom: 4 }}>Singer Name</Text>
          <Text style={{ color: '#B0B0B0', fontSize: 12, fontFamily: 'Ruda-Regular' }}>2.3M listeners/month</Text>
        </View>
        <View style={{ alignItems: 'center', flexDirection: 'row', gap: 6.67 }}>
          <Image
            source={require('../assets/images/spot.png')}
            style={{ width: 22.15, height: 22.15, resizeMode: 'contain', borderRadius: 2 }}
          />
          <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginTop: 2 }}>Playlist</Text>
        </View>
      </View>
    </View>
  );
}

function MoreInformationSection() {
  return (
    <View style={{ marginTop: 32, paddingHorizontal: 20 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular', marginBottom: 16 }}>More Information</Text>
      <View style={{
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#3D3D3D',
        marginBottom: 16,
        backgroundColor: 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 20.36,
        paddingRight: 121.06,
        paddingTop: 14,
        paddingBottom: 14,
      }}>
        <Image
          source={require('../assets/images/ep_star.png')}
          style={{ width: 20.3, height: 19.3, resizeMode: 'contain', marginRight: 16 }}
        />
        <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular' }}>Highlights</Text>
      </View>
      <View style={{
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#3D3D3D',
        backgroundColor: 'transparent',
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 20.36,
        paddingRight: 121.06,
        paddingTop: 14,
        paddingBottom: 14,
      }}>
        <Image
          source={require('../assets/images/filest.png')}
          style={{ width: 20.3, height: 19.3, resizeMode: 'contain', marginRight: 16 }}
        />
        <Text style={{ color: '#fff', fontSize: 18, fontFamily: 'Ruda-Regular' }}>Terms and conditions</Text>
      </View>
    </View>
  );
}

const ConcertDetailCard = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Get event data from params or use default
    const eventData = params.eventData ? JSON.parse(params.eventData as string) : null;
    console.log('ConcertDetailCard received event data:', eventData);
    
    const details = MockEventDetailsService.getEventDetails(eventData);
    console.log('ConcertDetailCard using event details:', details.title);
    
    setEventDetails(details);
    setLoading(false);
  }, [params]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
        <ActivityIndicator size="large" color="#00F0B2" />
        <Text style={{ color: '#fff', marginTop: 16 }}>Loading event details...</Text>
      </View>
    );
  }

  if (!eventDetails) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
        <Text style={{ color: '#fff' }}>Event not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, height: '100%' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 72.51 }} showsVerticalScrollIndicator={false}>
        <View style={styles.cardContainer}>
          <View style={styles.imageWrapper}>
            <Image
              source={imageError ? eventDetails.image : (eventDetails.imageUrl ? { uri: eventDetails.imageUrl } : eventDetails.image)}
              style={styles.image}
              onError={(error) => {
                console.log('Image loading error:', error.nativeEvent.error);
                console.log('Image URL:', eventDetails.imageUrl);
                setImageError(true);
              }}
              onLoad={() => {
                console.log('Image loaded successfully:', eventDetails.imageUrl || 'local image');
                setImageError(false);
              }}
            />
            {/* <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Image source={require('../assets/images/navigate.png')} style={styles.backIcon} />
            </TouchableOpacity> */}
          </View>
          <View style={styles.infoSection}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{eventDetails.title}</Text>
                <Text style={styles.subtitle}>{eventDetails.subtitle}</Text>
              </View>
              <View style={styles.interestedBlock}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
                  <Image source={require('../assets/images/Star.png')} style={styles.starIcon} />
                  <View style={{ marginLeft: 8, alignItems: 'center' }}>
                    <Text style={styles.interestedText}>{eventDetails.interested.toLocaleString()}</Text>
                    <Text style={styles.interestedLabel}>Interested</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
          {/* Info Strips */}
          <View style={styles.infoStripsContainer}>
            <View style={styles.infoStrip}>
              <Image source={require('../assets/images/mdi_calendar-time.png')} style={styles.stripIcon} />
              <View style={styles.stripTextBlock}>
                <Text style={styles.stripTitle}>{eventDetails.date} | {eventDetails.time}</Text>
                <Text style={styles.stripSubtitle}>Gate opens 30 minutes before</Text>
              </View>
            </View>
            <View style={styles.infoStrip}>
              <Image source={require('../assets/images/concertnavigation.png')} style={styles.stripIcon} />
              <View style={styles.stripTextBlock}>
                <Text style={styles.stripTitle}>{eventDetails.venue}</Text>
                <Text style={styles.stripSubtitle}>{eventDetails.location}</Text>
              </View>
            </View>
          </View>
          {/* Artists Section */}
          <View style={styles.artistsSection}>
            <Text style={styles.artistsTitle}>Artists</Text>
            <View style={styles.artistsRow}>
              {eventDetails.artists.map((artist, index) => (
                <View key={index} style={styles.artistCard}>
                  <Image source={artist.image} style={styles.artistImage} />
                  <Text style={styles.artistName} numberOfLines={1} ellipsizeMode="tail">
                    {artist.name}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          {/* About Section */}
          <View style={{ paddingHorizontal: 20, marginTop: 28 }}>
            <Text style={{ color: '#fff', fontSize: 20, fontFamily: 'Ruda-Regular', marginBottom: 8 }}>About</Text>
            <AboutSection description={eventDetails.description} />
          </View>
          {/* Language and Itinerary Section */}
          <View style={{ width: '100%', marginTop: 20 }}>
            {/* <LanguageCard languages={eventDetails.languages} />
            <ItineraryCard itinerary={eventDetails.itinerary} />
            <CitiesSection /> */}
            <GallerySection />
            {/* <PlaylistSection /> */}
            {/* <View style={{ flexDirection: 'column', marginTop: 32 }}>
              <MoreInfoCard
                iconSource={require('../assets/images/ep_star.png')}
                label="Highlights"
                details={eventDetails.highlights}
              />
              <MoreInfoCard
                iconSource={require('../assets/images/filest.png')}
                label="Terms and conditions"
                details={[eventDetails.terms]}
              />
            </View> */}
          </View>
        </View>
      </ScrollView>

      {/* Fixed Buy Tickets Bar */}
      <TouchableOpacity 
        onPress={() => {
          console.log('Buy Tickets pressed - navigating to TicketBooking');
          router.push('/TicketBooking');
        }}
        activeOpacity={0.8}
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 100 }}
      >
        <LinearGradient
          colors={["#FF8A00", "#F1F446"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.buyBar}
        >
          <View style={styles.buyBarLeft}>
            <Text style={styles.buyBarLabel}>Starts from</Text>
            <Text style={styles.buyBarPrice}>₹{eventDetails.price}</Text>
          </View>
          <View style={styles.buyBarRight}>
            <Image source={require('../assets/images/card.png')} style={styles.buyBarIcon} />
            <Text style={styles.buyBarButtonText}>Buy Tickets - ₹{eventDetails.price}</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: screenWidth,
    backgroundColor: '#181C17',
  },
  imageWrapper: {
    width: 439.02,
    height: 290,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 6,
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
    resizeMode: 'contain',
  },
  infoSection: {
    backgroundColor: '#181C17',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#B0B0B0',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    marginBottom: 0,
  },
  interestedBlock: {
    alignItems: 'flex-end',
    marginLeft: 16,
    marginTop: 0,
  },
  starIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginBottom: 2,
  },
  interestedText: {
    color: '#FFD700',
    fontSize: 18,
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 0,
    marginLeft: 6,
  },
  interestedLabel: {
    color: '#B0B0B0',
    fontSize: 12,
    fontFamily: 'Ruda-Regular',
    textAlign: 'right',
    marginTop: -2,
  },
  infoStripsContainer: {
    marginTop: 18,
    alignItems: 'center',
    gap: 11.31,
  },
  infoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 0.5,
    borderColor: '#3D3D3D',
    borderRadius: 8,
    width: 380,
    height: 60,
    paddingLeft: 20.36,
    paddingTop: 15,
    paddingRight: 11,
    paddingBottom: 15,
    marginBottom: 0,
    marginHorizontal: 16,
  },
  stripIcon: {
    width: 18.86,
    height: 20.74,
    resizeMode: 'contain',
    marginRight: 16,
  },
  stripTextBlock: {
    flex: 1,
  },
  stripTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    marginBottom: 2,
    opacity: 0.9,
    letterSpacing: 0,
  },
  stripSubtitle: {
    color: '#7C7C7C',
    fontSize: 11.31,
    fontFamily: 'Ruda-Regular',
    opacity: 0.9,
    letterSpacing: 0,
  },
  artistsSection: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  artistsTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Ruda-Regular',
    marginBottom: 12,
  },
  artistsRow: {
    flexDirection: 'row',
    gap: 24,
  },
  artistCard: {
    alignItems: 'center',
    width: 90.51,
  },
  artistImage: {
    width: 90.51,
    height: 90.51,
    borderRadius: 6.79,
    marginBottom: 6,
    resizeMode: 'cover',
  },
  artistName: {
    color: '#fff',
    fontSize: 11.31,
    fontFamily: 'Ruda-Regular',
    textAlign: 'center',
    width: 90.51,
  },
  buyBar: {
    height: 72.51,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 32,
    paddingRight: 32,
    paddingTop: 20,
    paddingBottom: 20,
  },
  buyBarLeft: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  buyBarLabel: {
    color: '#222',
    fontSize: 12,
    fontFamily: 'Ruda-Regular',
    marginBottom: 2,
  },
  buyBarPrice: {
    color: '#222',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    opacity: 0.9,
  },
  buyBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buyBarIcon: {
    width: 26,
    height: 18.69,
    resizeMode: 'contain',
    marginRight: 8,
  },
  buyBarButtonText: {
    color: '#222',
    fontSize: 18,
    fontFamily: 'Ruda-Regular',
    letterSpacing: -0.04,
    lineHeight: undefined,
  },
});

export default ConcertDetailCard; 