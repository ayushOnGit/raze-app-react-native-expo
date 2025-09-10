import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const SeatingLayout = () => (
  <View style={styles.container}>
    {/* Stage */}
    <View style={styles.stageRow}>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/stage.png')} style={styles.stage} />
        <Text style={styles.stageText}>Stage</Text>
      </View>
    </View>
    {/* Main seating area */}
    <View style={styles.middleRow}>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/rightseats.png')} style={styles.side} />
        <Text style={styles.sideText}>Left</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/middleseats.png')} style={styles.middle} />
        <Text style={styles.middleText}>Front</Text>
      </View>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/leftseats.png')} style={styles.side} />
        <Text style={styles.sideText}>Right</Text>
      </View>
    </View>
    {/* Sitting area */}
    <View style={styles.sittingRow}>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/sitting.png')} style={styles.sitting} />
        <Text style={styles.sittingText}>Sitting</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 24,
  },
  stageRow: {
    alignItems: 'center',
    marginBottom: 12,
  },
  imageContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  stage: {
    width: 297,
    height: 78,
    resizeMode: 'contain',
    borderRadius: 5.19,
  },
  stageText: {
    position: 'absolute',
    color: '#131421',
    fontSize: 14,
    fontFamily: 'ruda-regular',
    top: '50%',
    transform: [{ translateY: -7 }],
  },
  middleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  side: {
    width: 90.37,
    height: 220,
    resizeMode: 'contain',
    marginHorizontal: -15,
  },
  sideText: {
    position: 'absolute',
    color: '#131421',
    fontSize: 12,
    fontFamily: 'ruda-regular',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -30 }, { translateY: -6 }, { rotate: '90deg' }],
  },
  middle: {
    width: 209,
    height: 227,
    resizeMode: 'contain',
    marginHorizontal: 0,
  },
  middleText: {
    position: 'absolute',
    color: '#131421',
    fontSize: 14,
    fontFamily: 'ruda-regular',
    top: '50%',
    transform: [{ translateY: -7 }],
  },
  sittingRow: {
    alignItems: 'center',
  },
  sitting: {
    width: 354,
    height: 70,
    resizeMode: 'contain',
  },
  sittingText: {
    position: 'absolute',
    color: '#131421',
    fontSize: 14,
    fontFamily: 'ruda-regular',
    top: '50%',
    transform: [{ translateY: -7 }],
  },
});

export default SeatingLayout;