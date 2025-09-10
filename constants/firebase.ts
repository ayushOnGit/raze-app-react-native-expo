import { getApp, initializeApp } from 'firebase/app';
import { getAuth, PhoneAuthProvider } from 'firebase/auth';

// Your Firebase configuration object
const firebaseConfig = {
  apiKey: "AIzaSyDED3S_uKt8kR4Ao9rWZJTCPIqQhGNj4lA",
  authDomain: "cirkle-mobile-application.firebaseapp.com",
  projectId: "cirkle-mobile-application",
  storageBucket: "cirkle-mobile-application.firebasestorage.app",
  messagingSenderId: "303520679148",
  appId: "1:303520679148:web:1cdd02e4fceb8e3e33d1c9",
  measurementId: "G-RDKNKMLNGR"
};

// Initialize Firebase only if it hasn't been initialized already
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error: any) {
  if (error.code === 'app/duplicate-app') {
    // If Firebase is already initialized, get the existing app
    app = getApp();
  } else {
    throw error;
  }
}

// Initialize Firebase Authentication
// Note: The warning about AsyncStorage is informational in Firebase v12
// Firebase will still work correctly, but auth state may not persist between app restarts
// This is a known limitation in React Native Firebase v12
export const auth = getAuth(app);

// Create Phone Auth Provider
export const phoneProvider = new PhoneAuthProvider(auth);

// Export the app instance
export default app;

// Check if phone auth is supported in current environment
export const isPhoneAuthSupported = () => {
  try {
    // For React Native/mobile environments, phone auth should be supported
    // We'll check if we're in a React Native environment
    if (typeof navigator !== 'undefined' && navigator.userAgent) {
      // We're in a web environment
      return false;
    }
    // We're in a React Native/mobile environment
    return true;
  } catch (error) {
    console.warn('Phone authentication check failed:', error);
    // Default to true for mobile environments
    return true;
  }
}; 