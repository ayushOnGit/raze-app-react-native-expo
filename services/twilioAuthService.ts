import AsyncStorage from '@react-native-async-storage/async-storage';

// API base URL - adjust for your backend
const API_BASE_URL = 'https://api.cirkle.live/api';

interface TwilioOTPResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

interface TwilioSendOTPResponse extends TwilioOTPResponse {
  data?: {
    sid: string;
    phone_number: string;
    status: string;
    valid: boolean;
  };
}

interface TwilioVerifyOTPResponse extends TwilioOTPResponse {
  data?: {
    user: {
      id: string;
      name: string;
      email: string;
      phone: string;
      isVerified: boolean;
      wallet: number;
      role: string;
    };
    jwt: string;
    twilioSid: string;
  };
}

// Storage keys
const JWT_TOKEN_KEY = 'jwt_token';
const USER_DATA_KEY = 'user_data';
const TWILIO_SID_KEY = 'twilio_sid';

/**
 * 🔥 TWILIO OTP AUTHENTICATION SERVICE
 * 
 * This service provides phone OTP authentication using Twilio Verify API.
 * It's more reliable than Firebase for SMS delivery and easier to configure.
 */
class TwilioAuthService {

  // ===== TWILIO OTP AUTHENTICATION =====

  /**
   * Send OTP to phone number using Twilio Verify API
   */
  async sendOTP(phone: string): Promise<TwilioSendOTPResponse> {
    try {
      // Format phone number with country code if not present
      const formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`;
      
      console.log('📱 Sending Twilio OTP to:', formattedPhone);
      
      const response = await fetch(`${API_BASE_URL}/auth/twilio/send-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: formattedPhone
        }),
      });

      const result = await response.json();
      
      if (result.success && result.data?.sid) {
        // Store Twilio SID for verification
        await AsyncStorage.setItem(TWILIO_SID_KEY, result.data.sid);
        console.log('✅ Twilio OTP sent successfully');
      }

      return result;
    } catch (error) {
      console.error('❌ Send Twilio OTP error:', error);
      return {
        success: false,
        message: 'Network error occurred',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Verify OTP code using Twilio Verify API
   */
  async verifyOTP(code: string, userData?: { name: string; age: string; email: string; phone: string }): Promise<TwilioVerifyOTPResponse> {
    try {
      const twilioSid = await AsyncStorage.getItem(TWILIO_SID_KEY);
      
      if (!twilioSid) {
        return {
          success: false,
          message: 'Session expired. Please request a new OTP.',
          error: 'No Twilio SID found'
        };
      }

      // Format phone number
      const formattedPhone = userData?.phone ? 
        (userData.phone.startsWith('+') ? userData.phone : `+91${userData.phone}`) : 
        '+917291019063'; // Default for testing

      console.log('🔐 Verifying Twilio OTP:', { code, phone: formattedPhone });

      const response = await fetch(`${API_BASE_URL}/auth/twilio/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          phone_number: formattedPhone,
          twilio_sid: twilioSid,
          user_data: userData
        }),
      });

      const result = await response.json();

      if (result.success && result.data) {
        // Store JWT token and user data
        await AsyncStorage.setItem(JWT_TOKEN_KEY, result.data.jwt);
        await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(result.data.user));
        
        // Clear Twilio SID
        await AsyncStorage.removeItem(TWILIO_SID_KEY);
        
        console.log('✅ Twilio OTP verified successfully');
      }

      return result;
    } catch (error) {
      console.error('❌ Verify Twilio OTP error:', error);
      return {
        success: false,
        message: 'Network error occurred',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Resend OTP (uses same endpoint as sendOTP)
   */
  async resendOTP(phone: string): Promise<TwilioSendOTPResponse> {
    return this.sendOTP(phone);
  }

  // ===== USER SESSION MANAGEMENT =====

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<TwilioOTPResponse> {
    try {
      const token = await AsyncStorage.getItem(JWT_TOKEN_KEY);
      
      if (!token) {
        return {
          success: false,
          message: 'No authentication token found',
          error: 'Not authenticated'
        };
      }

      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });

      const result = await response.json();

      if (result.success && result.data?.user) {
        // Update stored user data
        await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(result.data.user));
      }

      return result;
    } catch (error) {
      console.error('❌ Get current user error:', error);
      return {
        success: false,
        message: 'Failed to get user profile',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<TwilioOTPResponse> {
    try {
      const token = await AsyncStorage.getItem(JWT_TOKEN_KEY);

      // Call logout endpoint if token exists
      if (token) {
        try {
          await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
          });
        } catch (error) {
          console.warn('Logout endpoint call failed:', error);
        }
      }

      // Clear local storage
      await AsyncStorage.multiRemove([
        JWT_TOKEN_KEY,
        USER_DATA_KEY,
        TWILIO_SID_KEY
      ]);

      console.log('✅ User logged out successfully');

      return {
        success: true,
        message: 'Logged out successfully'
      };
    } catch (error) {
      console.error('❌ Logout error:', error);
      return {
        success: false,
        message: 'Logout failed',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // ===== UTILITY METHODS =====

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem(JWT_TOKEN_KEY);
      return !!token;
    } catch (error) {
      console.error('❌ Auth check error:', error);
      return false;
    }
  }

  /**
   * Get stored JWT token
   */
  async getToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(JWT_TOKEN_KEY);
    } catch (error) {
      console.error('❌ Get token error:', error);
      return null;
    }
  }

  /**
   * Get stored user data
   */
  async getStoredUserData(): Promise<any | null> {
    try {
      const userData = await AsyncStorage.getItem(USER_DATA_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('❌ Get user data error:', error);
      return null;
    }
  }

  /**
   * Clear all authentication data
   */
  async clearAuthData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        JWT_TOKEN_KEY,
        USER_DATA_KEY,
        TWILIO_SID_KEY
      ]);
    } catch (error) {
      console.error('❌ Clear auth data error:', error);
    }
  }
}

// Export singleton instance
const twilioAuthService = new TwilioAuthService();

// Export the functions the components expect
export const sendOTP = (phone: string) => twilioAuthService.sendOTP(phone);
export const verifyOTP = (code: string, userData?: any) => twilioAuthService.verifyOTP(code, userData);
export const resendOTP = (phone: string) => twilioAuthService.resendOTP(phone);

// Export types
export type { TwilioOTPResponse, TwilioSendOTPResponse, TwilioVerifyOTPResponse };

// Export the service instance
export default twilioAuthService;

/**
 * 🚀 TWILIO SETUP INSTRUCTIONS
 * 
 * To complete the Twilio setup:
 * 
 * 1. **Create Twilio Account:**
 *    - Go to https://www.twilio.com/
 *    - Sign up for a free account
 *    - Get your Account SID and Auth Token
 * 
 * 2. **Set up Twilio Verify Service:**
 *    - In Twilio Console, go to Verify > Services
 *    - Create a new Verify Service
 *    - Note down the Service SID
 * 
 * 3. **Backend Integration:**
 *    - Your backend needs Twilio endpoints:
 *      POST /auth/twilio/send-otp
 *      POST /auth/twilio/verify-otp
 * 
 * 4. **Environment Variables:**
 *    TWILIO_ACCOUNT_SID=your_account_sid
 *    TWILIO_AUTH_TOKEN=your_auth_token
 *    TWILIO_VERIFY_SERVICE_SID=your_service_sid
 * 
 * 5. **Test Phone Numbers:**
 *    - Add your phone number to Twilio's verified numbers
 *    - For development, you can use Twilio test credentials
 */
