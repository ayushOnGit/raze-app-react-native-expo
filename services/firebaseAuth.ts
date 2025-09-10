import {
    onAuthStateChanged,
    PhoneAuthProvider,
    RecaptchaVerifier,
    signInWithCredential,
    signOut,
    User
} from 'firebase/auth';
import { auth, phoneProvider } from '../constants/firebase';

// Store verification ID globally
let verificationId: string | null = null;

// Create RecaptchaVerifier for web
export const createRecaptchaVerifier = (containerId: string) => {
  return new RecaptchaVerifier(auth, containerId, {
    size: 'invisible',
    callback: () => {
      console.log('reCAPTCHA solved');
    },
    'expired-callback': () => {
      console.log('reCAPTCHA expired');
    }
  });
};

// Send OTP to phone number
export const sendOTP = async (phoneNumber: string, recaptchaVerifier?: RecaptchaVerifier): Promise<boolean> => {
  try {
    console.log('Sending OTP to:', phoneNumber);
    
    // For web, we need recaptchaVerifier
    if (recaptchaVerifier) {
      verificationId = await phoneProvider.verifyPhoneNumber(phoneNumber, recaptchaVerifier);
    } else {
      // For mobile, we need to create a recaptcha verifier or use a different approach
      // For now, we'll require recaptchaVerifier for both web and mobile
      throw new Error('RecaptchaVerifier is required for phone authentication');
    }
    
    console.log('OTP sent successfully. Verification ID:', verificationId);
    return true;
  } catch (error) {
    console.error('Error sending OTP:', error);
    return false;
  }
};

// Verify OTP code
export const verifyOTP = async (code: string): Promise<{ success: boolean; user?: User; error?: string }> => {
  try {
    if (!verificationId) {
      throw new Error('No verification ID found. Please send OTP first.');
    }

    console.log('Verifying OTP code:', code);
    
    // Create credential with verification ID and code
    const credential = PhoneAuthProvider.credential(verificationId, code);
    
    // Sign in with credential
    const result = await signInWithCredential(auth, credential);
    
    console.log('OTP verified successfully. User:', result.user);
    
    // Clear verification ID after successful verification
    verificationId = null;
    
    return {
      success: true,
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
    await signOut(auth);
    console.log('User signed out successfully');
  } catch (error) {
    console.error('Error signing out:', error);
  }
};

// Get current user
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

// Listen to auth state changes
export const onAuthStateChange = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return auth.currentUser !== null;
}; 