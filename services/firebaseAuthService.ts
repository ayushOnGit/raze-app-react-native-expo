import { auth } from '../constants/firebase';
import { 
  signInWithPhoneNumber, 
  PhoneAuthProvider, 
  signInWithCredential,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  RecaptchaVerifier
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from './apiServiceNew';

// Phone number authentication
export const sendOTP = async (phoneNumber: string) => {
  try {
    // For React Native, you might need to use a different approach
    // This is a simplified version - you may need to implement reCAPTCHA
    const confirmation = await signInWithPhoneNumber(auth, phoneNumber);
    return { success: true, confirmation };
  } catch (error) {
    console.error('Send OTP error:', error);
    return { success: false, error: error.message };
  }
};

// Verify OTP and authenticate with backend
export const verifyOTP = async (confirmation: any, otp: string) => {
  try {
    const result = await confirmation.confirm(otp);
    const user = result.user;
    
    // Get Firebase ID token
    const idToken = await user.getIdToken();
    
    // Verify with backend and get JWT token
    const response = await apiService.verifyFirebaseToken(idToken);
    
    if (response.success) {
      // Store JWT token and user data
      await AsyncStorage.setItem('jwt_token', response.data.token);
      await AsyncStorage.setItem('user_uid', response.data.firebaseUser.uid);
      await AsyncStorage.setItem('user_phone', response.data.user.phone);
      await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
      
      return {
        success: true,
        user: response.data.user,
        firebaseUser: response.data.firebaseUser
      };
    } else {
      throw new Error(response.message);
    }
  } catch (error) {
    console.error('Verify OTP error:', error);
    return { success: false, error: error.message };
  }
};

// Sign out
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    await AsyncStorage.multiRemove(['jwt_token', 'user_uid', 'user_phone', 'user_data']);
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, error: error.message };
  }
};

// Check authentication state
export const checkAuthState = () => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe();
      if (user) {
        try {
          const idToken = await user.getIdToken();
          const response = await apiService.verifyFirebaseToken(idToken);
          
          if (response.success) {
            await AsyncStorage.setItem('jwt_token', response.data.token);
            await AsyncStorage.setItem('user_uid', response.data.firebaseUser.uid);
            await AsyncStorage.setItem('user_phone', response.data.user.phone);
            await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
            
            resolve({
              isAuthenticated: true,
              user: response.data.user,
              firebaseUser: response.data.firebaseUser
            });
          } else {
            resolve({ isAuthenticated: false });
          }
        } catch (error) {
          console.error('Auth state check error:', error);
          resolve({ isAuthenticated: false });
        }
      } else {
        resolve({ isAuthenticated: false });
      }
    });
  });
};

// Get stored authentication data
export const getStoredAuthData = async () => {
  try {
    const [jwtToken, userUid, userPhone, userData] = await AsyncStorage.multiGet([
      'jwt_token',
      'user_uid', 
      'user_phone',
      'user_data'
    ]);

    if (jwtToken[1] && userUid[1] && userPhone[1]) {
      return {
        isAuthenticated: true,
        jwtToken: jwtToken[1],
        userUid: userUid[1],
        userPhone: userPhone[1],
        userData: userData[1] ? JSON.parse(userData[1]) : null
      };
    }
    return { isAuthenticated: false };
  } catch (error) {
    console.error('Get stored auth data error:', error);
    return { isAuthenticated: false };
  }
};

// Refresh Firebase token and sync with backend
export const refreshAuthToken = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      const idToken = await user.getIdToken(true); // Force refresh
      const response = await apiService.verifyFirebaseToken(idToken);
      
      if (response.success) {
        await AsyncStorage.setItem('jwt_token', response.data.token);
        await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
        return { success: true, user: response.data.user };
      }
    }
    return { success: false };
  } catch (error) {
    console.error('Refresh auth token error:', error);
    return { success: false };
  }
};

// Check if user has stored authentication
export const hasStoredAuth = async () => {
  try {
    const authData = await getStoredAuthData();
    return authData.isAuthenticated;
  } catch (error) {
    console.error('Check stored auth error:', error);
    return false;
  }
};

// Restore authentication state
export const restoreAuthState = async () => {
  try {
    const authData = await getStoredAuthData();
    if (authData.isAuthenticated) {
      // Verify the stored token is still valid
      const response = await apiService.getProfile();
      if (response.success) {
        return {
          isAuthenticated: true,
          user: response.data.user,
          hasStoredAuthData: true
        };
      }
    }
    return { isAuthenticated: false, hasStoredAuthData: false };
  } catch (error) {
    console.error('Restore auth state error:', error);
    return { isAuthenticated: false, hasStoredAuthData: false };
  }
};
