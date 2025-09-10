import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';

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

interface EventCardProps {
  event?: EventData;
}

const EventCard = ({ event }: EventCardProps) => {
  const router = useRouter();
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  console.log('EventCard received event:', event);

  const handleCardPress = () => {
    router.push({
      pathname: '/ConcertDetailCard',
      params: { eventData: JSON.stringify(eventData) }
    });
  };

  const handleBookPress = () => {
    router.push({
      pathname: '/TicketBooking',
      params: { eventData: JSON.stringify(eventData) }
    });
  };

  // Fallback data if no event is provided
  const eventData = event || {
    id: 1,
    title: 'SAMAY',
    subtitle: 'RAINA',
    location: 'BANGALORE',
    time: '2h 20m',
    rating: 9.1,
    price: 399,
    type: 'STAND-UP',
    image: require('../assets/images/samay.png'),
    tags: ['Comedy', 'Open Mic', 'Theater'],
    gradientColors: ['#FF6B6B', '#4ECDC4']
  };

  // Use local Samay image for STAND-UP events
  const getImageSource = () => {
    if (eventData.type === 'STAND-UP' && eventData.title === 'SAMAY') {
      return require('../assets/images/samay.png');
    }
    return typeof eventData.image === 'string' ? { uri: eventData.image } : eventData.image;
  };

  console.log('EventCard - eventData.image:', eventData.image);
  console.log('EventCard - eventData:', JSON.stringify(eventData, null, 2));

  return (
    <TouchableOpacity onPress={handleCardPress} style={styles.cardContainer}>
      <View style={styles.imageContainer}>
        {imageLoading && (
          <View style={styles.imagePlaceholder}>
            <ActivityIndicator size="large" color="#00F0B2" />
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        )}
        {imageError && (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.errorText}>Image not available</Text>
          </View>
        )}
        <Image
          source={getImageSource()}
          style={[styles.image, { opacity: imageLoading || imageError ? 0 : 1 }]}
          resizeMode="cover"
          onError={(error) => {
            console.log('Image loading error:', error.nativeEvent.error);
            console.log('Image URL:', eventData.image);
            setImageError(true);
            setImageLoading(false);
          }}
          onLoad={() => {
            console.log('Image loaded successfully:', eventData.image);
            setImageLoading(false);
            setImageError(false);
          }}
        />
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.duration}>⏱ {eventData.time}</Text>
        <Text>
          <Text style={styles.ratingStar}>★ </Text>
          <Text style={styles.rating}>{eventData.rating}</Text>
        </Text>
      </View>
      <Text style={styles.eventType}>{eventData.type}</Text>
      <View style={styles.tagsRow}>
        {eventData.tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity style={styles.bookButton} onPress={handleBookPress}>
        <Text style={styles.bookButtonText}>Book ₹{eventData.price}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#212121',
    borderRadius: 50.67,
    padding: 16,
    alignItems: 'center',
    width: 301,
    height: 485,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  imageContainer: {
    width: 259,
    height: 299,
    borderRadius: 40,
    overflow: 'hidden',
    marginBottom: 8,
    position: 'relative',
    backgroundColor: '#444', // Debug background color
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  imagePlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 40,
  },
  loadingText: {
    color: '#fff',
    marginTop: 8,
    fontSize: 12,
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 12,
    textAlign: 'center',
  },
  cityLabelContainer: {
    position: 'absolute',
    bottom: 16,
    left: '50%',
    transform: [{ translateX: -60 }],
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
    alignItems: 'center',
    minWidth: 120,
  },
  cityLabel: {
    color: '#212121',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1,
    fontFamily: 'Ruda-Regular',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 2,
    marginBottom: 0,
  },
  duration: {
    color: '#fff',
    fontSize: 14.78,
    fontFamily: 'Ruda-Regular',
  },
  rating: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Ruda-Regular',
  },
  ratingStar: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Ruda-Regular',
  },
  eventType: {
    color: '#fff',
    fontSize: 25.34,
    letterSpacing: 1,
    marginVertical: 4,
    fontFamily: 'Ruda-Regular',
  },
  tagsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#27272a',
    borderRadius: 21.11,
    borderWidth: 0.53,
    borderColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginHorizontal: 3,
  },
  tagText: {
    color: '#fff',
    fontSize: 10.56,
    fontFamily: 'Ruda-Regular',
  },
  bookButton: {
    // backgroundColor: '#fff',
    // color :'white',
    borderRadius: 3.18,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    paddingHorizontal: 11.67,
    paddingVertical: 8.49,
    marginTop: 2,
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
  },
});

export default EventCard;