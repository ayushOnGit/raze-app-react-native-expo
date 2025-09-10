import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const backgroundImage = require('../assets/images/onboarding-bg.jpg'); // Place your background image here

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="cover">
      <TouchableOpacity style={styles.skip} onPress={() => router.replace('/(tabs)')}> 
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.headline}>No hustle in ticket booking</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.signUpButton} onPress={() => router.push('/signup')}>
            <LinearGradient
              colors={['#3479FF', '#22E6CE']}
              locations={[0.17, 1.0]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0.407, y: 0.914 }}
              style={styles.gradientButton}
            >
              <Text style={styles.signUpText}>Sign Up</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.signInButton} onPress={() => router.push('/SignInScreen')}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressDotActive} />
          <View style={styles.progressDot} />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  skip: {
    position: 'absolute',
    top: 50,
    right: 30,
    zIndex: 2,
  },
  skipText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    opacity: 0.8,
  },
  content: {
    alignItems: 'center',
    marginBottom: 80,
  },
  headline: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  signUpButton: {
    borderRadius: 8,
    marginRight: 8,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  signInButton: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderWidth: 1,
    borderColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  signInText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },
  progressDot: {
    width: 18,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progressDotActive: {
    width: 18,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1CB5FC',
  },
});