import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const categories = [
  { 
    label: 'EDM', 
    color: '#a259ff',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Music', 
    color: '#ff6f61',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Concert', 
    color: '#43b0f1',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Festival', 
    color: '#f5c518',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Food', 
    color: '#ffb347',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Campus', 
    color: '#7ed957',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Movies', 
    color: '#ff5757',
    image: 'https://images.unsplash.com/photo-1489599904847-130969cb0b5e?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Standup', 
    color: '#f67280',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=150&h=150&fit=crop&crop=center'
  },
  { 
    label: 'Standup', 
    color: '#355c7d',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=150&h=150&fit=crop&crop=center'
  },
];

const CARD_MARGIN = 10;
const CARD_WIDTH = 112;
const CARD_HEIGHT = 136;

const CategoryCard = ({ label, color, image, selected, onPress }: { 
  label: string; 
  color: string; 
  image: string;
  selected: boolean; 
  onPress: () => void 
}) => (
  <TouchableOpacity 
    style={[styles.card, selected && styles.cardSelected]} 
    onPress={onPress} 
    activeOpacity={0.85}
  >
    <View style={styles.imageContainer}>
      <Image 
        source={{ uri: image }} 
        style={styles.cardImage}
        resizeMode="cover"
      />
    </View>
    <Text style={styles.cardLabel}>{label}</Text>
  </TouchableOpacity>
);

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export default function InterestSelectionScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<number[]>([]);

  const toggleSelect = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      
      <View style={styles.gridContainer}>
        {chunkArray(categories, 3).map((row, rowIdx) => (
          <View key={rowIdx} style={styles.gridRow}>
            {row.map((cat, idx) => {
              const globalIdx = rowIdx * 3 + idx;
              return (
                <CategoryCard
                  key={cat.label + globalIdx}
                  label={cat.label}
                  color={cat.color}
                  image={cat.image}
                  selected={selected.includes(globalIdx)}
                  onPress={() => toggleSelect(globalIdx)}
                />
              );
            })}
          </View>
        ))}
      </View>
      
      <Text style={styles.headline}>
        <Text style={styles.headlineBold}>Select your area of{"\n"}interest</Text>
      </Text>
      
      <TouchableOpacity 
        style={styles.getStartedButton}
        onPress={() => router.push('/ForYouCard')}
      >
        <LinearGradient
          colors={["#3479FF", "#22E6CE"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </LinearGradient>
      </TouchableOpacity>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressDot} />
        <View style={[styles.progressDot, styles.progressDotActive]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingTop: 60,
    alignItems: 'center',
  },
  skip: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 2,
  },
  skipText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    fontWeight: 'normal',
    opacity: 0.8,
  },
  gridContainer: {
    marginTop: 64,
    marginBottom: 32,
    width: '100%',
    alignItems: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 5,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: '#000',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
    margin: CARD_MARGIN,
    borderWidth: 2,
    borderColor: '#323232',
    paddingHorizontal: 12,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardSelected: {
    borderColor: '#1CB5FC',
    backgroundColor: '#000',
    shadowColor: '#1CB5FC',
    shadowOpacity: 0.4,
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  cardLabel: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    fontWeight: 'normal',
    textAlign: 'center',
    marginTop: 2,
  },
  headline: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Ruda-Regular',
    fontWeight: 'normal',
    width: 377,
    height: 67,
    marginBottom: 32,
    textAlign: 'center',
    marginTop: 32,
    alignSelf: 'center',
    lineHeight: 34,
  },
  headlineBold: {
    fontFamily: 'Ruda-Regular',
    fontWeight: 'normal',
  },
  getStartedButton: {
    width: 377,
    height: 54,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 32,
    alignSelf: 'center',
    marginTop: 8,
  },
  gradientButton: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  getStartedText: {
    color: '#fff',
    fontFamily: 'Ruda-Regular',
    fontWeight: 'normal',
    fontSize: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 8,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 54,
  },
  progressDot: {
    width: 60,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progressDotActive: {
    backgroundColor: '#1CB5FC',
  },
  placeholder: {
    width: 84.34,
    height: 84.4,
    borderRadius: 10,
    backgroundColor: '#1E1E1E',
    marginBottom: 8,
    alignSelf: 'center',
  },
});