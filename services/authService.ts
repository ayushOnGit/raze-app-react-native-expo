import { auth, phoneProvider } from '../constants/firebase';
import { PhoneAuthProvider, signInWithCredential, RecaptchaVerifier } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from './apiService';

// Store verification ID globally for phone auth
let verificationId: string | null = null;

export interface AuthResponse {
  success: boolean;
  jwt?: string;
  error?: string;
  user?: any;
}

export interface UserData {
  name: string;
  age: string;
  email: string;
  phone: string;
}

// Send OTP to phone number using Firebase
export const sendOTP = async (phoneNumber: string): Promise<AuthResponse> => {
  try {
    console.log('Sending OTP to:', phoneNumber);
    
    // Format phone number with country code if not present
    const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
    
    // Check if this is a test phone number (including your current number)
    const isTestNumber = formattedPhone === '+16505551234' || 
                        formattedPhone === '+16505550000';
                        // Removed +917291019063 to enable real OTP
    
    if (isTestNumber) {
      console.log('🔧 Using test phone number - OTP will be 123456');
      // For test numbers, we can bypass the actual Firebase call
      verificationId = 'test-verification-id';
      return { success: true };
    }
    
    // Send OTP using Firebase Phone Auth for real numbers
    verificationId = await phoneProvider.verifyPhoneNumber(formattedPhone);
    
    console.log('OTP sent successfully. Verification ID:', verificationId);
    return { success: true };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send OTP'
    };
  }
};

// Verify OTP and authenticate with backend
export const verifyOTP = async (code: string, userData: UserData): Promise<AuthResponse> => {
  try {
    if (!verificationId) {
      throw new Error('No verification ID found. Please send OTP first.');
    }

    console.log('Verifying OTP code:', code);
    
    // Check if this is a test verification
    if (verificationId === 'test-verification-id') {
      if (code === '123456') {
        console.log('🔧 Test OTP verified successfully');
        // Create a mock user for testing
        const mockUser = {
          uid: 'test-user-id',
          phoneNumber: '+16505551234',
          getIdToken: async () => 'test-firebase-token'
        };
        
        // Verify with backend and get JWT
        const backendData = await apiService.verifyFirebaseToken('test-firebase-token');
        
        // Store JWT token and user data for test user
        await AsyncStorage.setItem('jwt_token', backendData.Jwt);
        await AsyncStorage.setItem('user_uid', 'test-user-id');
        await AsyncStorage.setItem('user_phone', '+16505551234');
        
        // Clear verification ID after successful verification
        verificationId = null;
        
        return {
          success: true,
          jwt: backendData.Jwt,
          user: mockUser
        };
      } else {
        throw new Error('Invalid test OTP. Use 123456 for test numbers.');
      }
    }
    
    // Create credential with verification ID and code for real numbers
    const credential = PhoneAuthProvider.credential(verificationId, code);
    
    // Sign in with Firebase
    const result = await signInWithCredential(auth, credential);
    
    console.log('Firebase authentication successful:', result.user);
    
    // Get Firebase ID token
    const idToken = await result.user.getIdToken();
    
    // Verify with backend and get JWT
    const backendData = await apiService.verifyFirebaseToken(idToken);
    
    // Store JWT token
    // You might want to use AsyncStorage or secure storage here
    await AsyncStorage.setItem('jwt_token', backendData.Jwt);
    await AsyncStorage.setItem('user_uid', result.user.uid);
    await AsyncStorage.setItem('user_phone', result.user.phoneNumber || '');
    
    // Clear verification ID after successful verification
    verificationId = null;
    
    return {
      success: true,
      jwt: backendData.Jwt,
      user: result.user
    };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Sign out user
export const signOutUser = async (): Promise<void> => {
  try {
    await auth.signOut();
    // Clear stored JWT token and user data
    await AsyncStorage.removeItem('jwt_token');
    await AsyncStorage.removeItem('user_uid');
    await AsyncStorage.removeItem('user_phone');
    console.log('User signed out successfully');
  } catch (error) {
    console.error('Error signing out:', error);
  }
};

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return auth.currentUser !== null;
};

// Get stored JWT token
export const getStoredJWT = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem('jwt_token');
  } catch (error) {
    console.error('Error getting stored JWT:', error);
    return null;
  }
};

// Get stored user data
export const getStoredUserData = async () => {
  try {
    const [jwt, uid, phone] = await Promise.all([
      AsyncStorage.getItem('jwt_token'),
      AsyncStorage.getItem('user_uid'),
      AsyncStorage.getItem('user_phone')
    ]);
    
    if (jwt && uid) {
      return { jwt, uid, phone };
    }
    return null;
  } catch (error) {
    console.error('Error getting stored user data:', error);
    return null;
  }
};

// Check if user has stored authentication data
export const hasStoredAuth = async (): Promise<boolean> => {
  try {
    const jwt = await AsyncStorage.getItem('jwt_token');
    const uid = await AsyncStorage.getItem('user_uid');
    return !!(jwt && uid);
  } catch (error) {
    console.error('Error checking stored auth:', error);
    return false;
  }
};

// Restore auth state from stored data
export const restoreAuthState = async () => {
  try {
    const storedData = await getStoredUserData();
    if (storedData) {
      // Return stored data for manual auth state management
      return {
        success: true,
        jwt: storedData.jwt,
        uid: storedData.uid,
        phone: storedData.phone
      };
    }
    return { success: false };
  } catch (error) {
    console.error('Error restoring auth state:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

// Resend OTP
export const resendOTP = async (phoneNumber: string): Promise<AuthResponse> => {
  try {
    // Clear previous verification ID
    verificationId = null;
    
    // Send new OTP
    return await sendOTP(phoneNumber);
  } catch (error) {
    console.error('Error resending OTP:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to resend OTP'
    };
  }
};
