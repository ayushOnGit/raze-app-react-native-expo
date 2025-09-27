import { 
  signInWithPhoneNumber, 
  PhoneAuthProvider, 
  signInWithCredential,
  ConfirmationResult,
  User,
  UserCredential,
  RecaptchaVerifier,
  ApplicationVerifier
} from 'firebase/auth';
import { auth } from '../constants/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Storage keys
const VERIFICATION_ID_KEY = 'firebase_verification_id';
const USER_PHONE_KEY = 'user_phone';

// Types
interface OTPSendResult {
  success: boolean;
  message: string;
  verificationId?: string;
  error?: string;
}

interface OTPVerifyResult {
  success: boolean;
  message: string;
  user?: User;
  userCredential?: UserCredential;
  error?: string;
}

/**
 * 🔥 EXPO FIREBASE AUTHENTICATION SERVICE
 * 
 * This service provides phone OTP authentication using Firebase SDK for Expo.
 * It handles both web (with reCAPTCHA) and mobile platforms seamlessly.
 */
class ExpoFirebaseAuthService {
  private recaptchaVerifier: RecaptchaVerifier | null = null;
  private confirmationResult: ConfirmationResult | null = null;

  /**
   * Initialize reCAPTCHA verifier for web platform
   */
  private initializeRecaptcha(): ApplicationVerifier | undefined {
    if (Platform.OS !== 'web') {
      return undefined;
    }

    try {
      // For web, we need reCAPTCHA
      this.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          console.log('🔒 reCAPTCHA solved');
        },
        'expired-callback': () => {
          console.log('🔒 reCAPTCHA expired');
        }
      });

      return this.recaptchaVerifier;
    } catch (error) {
      console.error('❌ reCAPTCHA initialization error:', error);
      return undefined;
    }
  }

  /**
   * Send OTP to phone number
   */
  async sendOTP(phoneNumber: string): Promise<OTPSendResult> {
    try {
      console.log('📱 Sending OTP to:', phoneNumber);

      // Format phone number (ensure it has country code)
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;

      // For web platform, initialize reCAPTCHA
      let appVerifier: ApplicationVerifier | undefined;
      if (Platform.OS === 'web') {
        appVerifier = this.initializeRecaptcha();
        if (!appVerifier) {
          return {
            success: false,
            message: 'reCAPTCHA initialization failed',
            error: 'reCAPTCHA required for web platform'
          };
        }
      }

      // Send OTP
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        appVerifier
      );

      // Store confirmation result and phone number
      this.confirmationResult = confirmationResult;
      await AsyncStorage.setItem(VERIFICATION_ID_KEY, confirmationResult.verificationId);
      await AsyncStorage.setItem(USER_PHONE_KEY, formattedPhone);

      console.log('✅ OTP sent successfully');
      console.log('🔑 Verification ID:', confirmationResult.verificationId);

      return {
        success: true,
        message: 'OTP sent successfully',
        verificationId: confirmationResult.verificationId
      };

    } catch (error: any) {
      console.error('❌ Send OTP error:', error);
      
      let errorMessage = 'Failed to send OTP';
      
      // Handle specific Firebase errors
      switch (error.code) {
        case 'auth/invalid-phone-number':
          errorMessage = 'Invalid phone number format';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many requests. Please try again later';
          break;
        case 'auth/captcha-check-failed':
          errorMessage = 'reCAPTCHA verification failed';
          break;
        case 'auth/quota-exceeded':
          errorMessage = 'SMS quota exceeded. Please try again later';
          break;
        default:
          errorMessage = error.message || 'Failed to send OTP';
      }

      return {
        success: false,
        message: errorMessage,
        error: error.code || 'unknown'
      };
    }
  }

  /**
   * Verify OTP code
   */
  async verifyOTP(otpCode: string): Promise<OTPVerifyResult> {
    try {
      console.log('🔐 Verifying OTP code:', otpCode);

      if (!this.confirmationResult) {
        // Try to restore from storage if needed
        const verificationId = await AsyncStorage.getItem(VERIFICATION_ID_KEY);
        if (!verificationId) {
          return {
            success: false,
            message: 'No verification session found. Please request a new OTP.',
            error: 'no-verification-session'
          };
        }
      }

      let userCredential: UserCredential;

      if (this.confirmationResult) {
        // Direct confirmation (recommended)
        userCredential = await this.confirmationResult.confirm(otpCode);
      } else {
        // Fallback: manual credential verification
        const verificationId = await AsyncStorage.getItem(VERIFICATION_ID_KEY);
        if (!verificationId) {
          return {
            success: false,
            message: 'Verification session expired',
            error: 'session-expired'
          };
        }

        const credential = PhoneAuthProvider.credential(verificationId, otpCode);
        userCredential = await signInWithCredential(auth, credential);
      }

      const user = userCredential.user;
      
      console.log('✅ OTP verified successfully');
      console.log('👤 User UID:', user.uid);
      console.log('📱 Phone:', user.phoneNumber);

      // Clean up stored data
      await AsyncStorage.multiRemove([VERIFICATION_ID_KEY, USER_PHONE_KEY]);
      this.confirmationResult = null;

      return {
        success: true,
        message: 'Phone number verified successfully',
        user: user,
        userCredential: userCredential
      };

    } catch (error: any) {
      console.error('❌ Verify OTP error:', error);

      let errorMessage = 'Invalid OTP code';

      // Handle specific Firebase errors
      switch (error.code) {
        case 'auth/invalid-verification-code':
          errorMessage = 'Invalid OTP code. Please check and try again.';
          break;
        case 'auth/code-expired':
          errorMessage = 'OTP code has expired. Please request a new one.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        default:
          errorMessage = error.message || 'Failed to verify OTP';
      }

      return {
        success: false,
        message: errorMessage,
        error: error.code || 'unknown'
      };
    }
  }

  /**
   * Resend OTP (same as sendOTP)
   */
  async resendOTP(): Promise<OTPSendResult> {
    try {
      const phoneNumber = await AsyncStorage.getItem(USER_PHONE_KEY);
      if (!phoneNumber) {
        return {
          success: false,
          message: 'No phone number found. Please start over.',
          error: 'no-phone-number'
        };
      }

      return this.sendOTP(phoneNumber);
    } catch (error: any) {
      console.error('❌ Resend OTP error:', error);
      return {
        success: false,
        message: 'Failed to resend OTP',
        error: error.message
      };
    }
  }

  /**
   * Get current Firebase user
   */
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  /**
   * Get Firebase ID token
   */
  async getIdToken(forceRefresh: boolean = false): Promise<string | null> {
    try {
      const user = auth.currentUser;
      if (!user) {
        return null;
      }

      const idToken = await user.getIdToken(forceRefresh);
      return idToken;
    } catch (error) {
      console.error('❌ Get ID token error:', error);
      return null;
    }
  }

  /**
   * Sign out user
   */
  async signOut(): Promise<boolean> {
    try {
      await auth.signOut();
      
      // Clean up stored data
      await AsyncStorage.multiRemove([VERIFICATION_ID_KEY, USER_PHONE_KEY]);
      this.confirmationResult = null;
      this.recaptchaVerifier = null;

      console.log('✅ User signed out successfully');
      return true;
    } catch (error) {
      console.error('❌ Sign out error:', error);
      return false;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!auth.currentUser;
  }

  /**
   * Listen to authentication state changes
   */
  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }

  /**
   * Clean up resources
   */
  cleanup(): void {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear();
      this.recaptchaVerifier = null;
    }
    this.confirmationResult = null;
  }
}

// Create singleton instance
const expoFirebaseAuth = new ExpoFirebaseAuthService();

// Export the service
export default expoFirebaseAuth;

// Export types
export type { OTPSendResult, OTPVerifyResult };

/**
 * 🚀 USAGE EXAMPLES
 * 
 * // Send OTP
 * const sendResult = await expoFirebaseAuth.sendOTP('+917291019063');
 * if (sendResult.success) {
 *   console.log('OTP sent!');
 * }
 * 
 * // Verify OTP
 * const verifyResult = await expoFirebaseAuth.verifyOTP('123456');
 * if (verifyResult.success) {
 *   console.log('User authenticated:', verifyResult.user);
 *   
 *   // Get Firebase ID token for backend
 *   const idToken = await expoFirebaseAuth.getIdToken();
 *   
 *   // Verify with your backend
 *   const backendResult = await apiService.verifyFirebaseToken(idToken);
 * }
 * 
 * // Listen to auth state
 * const unsubscribe = expoFirebaseAuth.onAuthStateChanged((user) => {
 *   if (user) {
 *     console.log('User signed in:', user.uid);
 *   } else {
 *     console.log('User signed out');
 *   }
 * });
 * 
 * // Clean up listener
 * unsubscribe();
 */
