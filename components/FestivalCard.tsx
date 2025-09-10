import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ImageBackground, StyleSheet, TouchableOpacity, View } from 'react-native';
import AppText from './AppText';

const screenWidth = Dimensions.get('window').width;

const FestivalCard = () => {
  const router = useRouter();

  const handleCardPress = () => {
    router.push('/ConcertDetailCard');
  };

  const handleBookPress = () => {
    router.push('/ConcertDetailCard');
  };

  return (
    <TouchableOpacity onPress={handleCardPress} style={styles.cardContainer}>
      <ImageBackground
        source={require('../assets/images/festcard.jpg')}
        style={styles.imageBackground}
        imageStyle={styles.imageStyle}
      >
        <LinearGradient
          colors={["#AB55FF", "#250149"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.65, y: 1 }}
          style={styles.gradientOverlay}
        />
        <View style={styles.content}>
          <AppText style={styles.title}>Brightlight Music Festival</AppText>
          <View style={styles.detailRow}>
            <Image source={require('../assets/images/musicnearyou.png')} style={styles.icon} />
            <AppText style={styles.detailText}>Indie Rock</AppText>
          </View>
          <View style={styles.detailRow}>
            <Image source={require('../assets/images/ticket.png')} style={styles.icon} />
            <AppText style={styles.detailText}>₹1000 - ₹9000</AppText>
          </View>
          <View style={styles.detailRow}>
            <Image source={require('../assets/images/locationnearyou.png')} style={styles.icon} />
            <AppText style={styles.detailText}>Bangalore</AppText>
          </View>
          <TouchableOpacity style={styles.bookButton} onPress={handleBookPress}>
            <AppText style={styles.bookButtonText}>Book</AppText>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: Math.min(361.47, screenWidth - 32),
    aspectRatio: 1.6,
    borderRadius: 13.6,
    backgroundColor: '#222',
    margin: 16,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    // Shadow for Android
    elevation: 10,
    alignSelf: 'center',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  imageStyle: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 13.6,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 13.6,
    opacity: 0.85,
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
  },
  title: {
    color: '#fff',
    fontSize: 21.65,
    fontFamily: 'Ruda-Regular',
    marginBottom: 8,
    lineHeight: 33.7,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    width: 11.6,
    height: 14.32,
    resizeMode: 'contain',
    marginRight: 8,
  },
  detailText: {
    color: '#fff',
    fontSize: 14.43,
    fontFamily: 'Ruda-Regular',
  },
  bookButton: {
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 3.61,
    paddingHorizontal: 13.23,
    paddingVertical: 9.62,
    backgroundColor: 'transparent',
    marginTop: 12,
    alignSelf: 'flex-start',
    marginLeft: 16,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 14.43,
    fontWeight: '600',
    fontFamily: 'Ruda-Regular',
  },
});

export default FestivalCard; 