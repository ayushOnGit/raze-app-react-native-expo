import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence, Auth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Firebase configuration
// TODO: Replace with your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDED3S_uKt8kR4Ao9rWZJTCPIqQhGNj4lA",
  authDomain: "cirkle-mobile-application.firebaseapp.com",
  projectId: "cirkle-mobile-application",
  storageBucket: "cirkle-mobile-application.firebasestorage.app",
  messagingSenderId: "303520679148",
  appId: "1:303520679148:web:70ff637008da7f1533d1c9",
  measurementId: "G-G1P3Z9BK3S"
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;

try {
  // Check if any Firebase apps are already initialized
  if (getApps().length === 0) {
    console.log('🔥 Initializing Firebase app...');
    app = initializeApp(firebaseConfig);
  } else {
    console.log('🔥 Using existing Firebase app...');
    app = getApps()[0];
  }

  // Initialize Firebase Auth with persistence for React Native
  if (Platform.OS === 'web') {
    // For web, use regular getAuth
    auth = getAuth(app);
  } else {
    // For mobile platforms, initialize with AsyncStorage persistence
    try {
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch (error: any) {
      // If auth is already initialized, just get the existing instance
      if (error.code === 'auth/already-initialized') {
        auth = getAuth(app);
      } else {
        throw error;
      }
    }
  }

  console.log('✅ Firebase initialized successfully');
  console.log('📱 Platform:', Platform.OS);
  console.log('🔑 Project ID:', firebaseConfig.projectId);

} catch (error) {
  console.error('❌ Firebase initialization error:', error);
  throw error;
}

// Export the auth instance
export { auth };
export default app;

/**
 * 🔥 FIREBASE SETUP INSTRUCTIONS
 * 
 * To complete the Firebase setup:
 * 
 * 1. **Get your Firebase configuration:**
 *    - Go to Firebase Console (https://console.firebase.google.com)
 *    - Select your project
 *    - Go to Project Settings > General > Your apps
 *    - Copy the Firebase SDK configuration
 *    - Replace the firebaseConfig object above
 * 
 * 2. **Enable Phone Authentication:**
 *    - In Firebase Console, go to Authentication > Sign-in method
 *    - Enable "Phone" provider
 *    - Add your phone number for testing (optional)
 * 
 * 3. **Configure for Expo:**
 *    - No additional native configuration needed for Expo managed workflow
 *    - For bare React Native, you'd need to configure iOS/Android separately
 * 
 * 4. **Environment Variables (Optional):**
 *    - You can move sensitive config to environment variables
 *    - Use Expo Constants for environment-specific configs
 * 
 * 5. **reCAPTCHA Configuration (Web only):**
 *    - For web platform, reCAPTCHA will be automatically handled
 *    - For testing, you can add test phone numbers in Firebase Console
 */
