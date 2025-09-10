import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from './apiService';

export interface UserProfile {
  user_id: number;
  uid: string;
  auth_backend: string;
  name: string | null;
  phone_number: string | null;
  email: string | null;
  birthdate: string | null;
  is_onboarded: boolean;
  profile_picture: string | null;
  allow_app_notification: boolean;
  date_joined: string;
}

export interface Wallet {
  wallet_id: number;
  user: number;
  balance: string;
  can_receive_payments: boolean;
}

export interface WalletTransaction {
  transaction_id: number;
  wallet: number;
  amount: string;
  transaction_type: 'credit' | 'debit';
  timestamp: string;
  description: string | null;
}

export class UserService {
  private static instance: UserService;
  private currentUser: UserProfile | null = null;
  private currentWallet: Wallet | null = null;

  private constructor() {}

  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  // ===== AUTHENTICATION =====

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem('jwt_token');
      return !!token;
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  }

  /**
   * Get stored JWT token
   */
  async getJWTToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('jwt_token');
    } catch (error) {
      console.error('Error getting JWT token:', error);
      return null;
    }
  }

  /**
   * Store JWT token
   */
  async storeJWTToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem('jwt_token', token);
    } catch (error) {
      console.error('Error storing JWT token:', error);
      throw error;
    }
  }

  /**
   * Clear authentication data
   */
  async clearAuth(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        'jwt_token',
        'user_uid',
        'user_phone',
        'user_profile'
      ]);
      this.currentUser = null;
      this.currentWallet = null;
    } catch (error) {
      console.error('Error clearing auth data:', error);
      throw error;
    }
  }

  // ===== USER PROFILE =====

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<UserProfile | null> {
    try {
      if (this.currentUser) {
        return this.currentUser;
      }

      const profile = await apiService.getUserProfile();
      this.currentUser = profile;
      
      // Cache profile in AsyncStorage
      await AsyncStorage.setItem('user_profile', JSON.stringify(profile));
      
      return profile;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(updates: Partial<UserProfile>): Promise<UserProfile | null> {
    try {
      const updatedProfile = await apiService.updateUserProfile(updates);
      this.currentUser = updatedProfile;
      
      // Update cached profile
      await AsyncStorage.setItem('user_profile', JSON.stringify(updatedProfile));
      
      return updatedProfile;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }

  /**
   * Refresh user profile from server
   */
  async refreshProfile(): Promise<UserProfile | null> {
    this.currentUser = null;
    return await this.getCurrentUser();
  }

  /**
   * Check if user is onboarded
   */
  async isUserOnboarded(): Promise<boolean> {
    try {
      const user = await this.getCurrentUser();
      return user?.is_onboarded || false;
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  }

  // ===== WALLET =====

  /**
   * Get user wallet
   */
  async getWallet(): Promise<Wallet | null> {
    try {
      if (this.currentWallet) {
        return this.currentWallet;
      }

      const wallet = await apiService.getUserWallet();
      this.currentWallet = wallet;
      return wallet;
    } catch (error) {
      console.error('Error getting wallet:', error);
      return null;
    }
  }

  /**
   * Get wallet transactions
   */
  async getWalletTransactions(): Promise<WalletTransaction[]> {
    try {
      return await apiService.getWalletTransactions();
    } catch (error) {
      console.error('Error getting wallet transactions:', error);
      return [];
    }
  }

  /**
   * Recharge wallet
   */
  async rechargeWallet(amount: number): Promise<boolean> {
    try {
      await apiService.rechargeWallet(amount);
      // Refresh wallet data
      this.currentWallet = null;
      return true;
    } catch (error) {
      console.error('Error recharging wallet:', error);
      throw error;
    }
  }

  // ===== USER STATE MANAGEMENT =====

  /**
   * Initialize user service
   */
  async initialize(): Promise<void> {
    try {
      // Check if we have cached profile
      const cachedProfile = await AsyncStorage.getItem('user_profile');
      if (cachedProfile) {
        this.currentUser = JSON.parse(cachedProfile);
      }

      // Check if we have cached wallet
      const cachedWallet = await AsyncStorage.getItem('user_wallet');
      if (cachedWallet) {
        this.currentWallet = JSON.parse(cachedWallet);
      }
    } catch (error) {
      console.error('Error initializing user service:', error);
    }
  }

  /**
   * Get user display name
   */
  getUserDisplayName(): string {
    if (this.currentUser?.name) {
      return this.currentUser.name;
    }
    if (this.currentUser?.phone_number) {
      return this.currentUser.phone_number;
    }
    if (this.currentUser?.email) {
      return this.currentUser.email.split('@')[0];
    }
    return 'User';
  }

  /**
   * Get user avatar
   */
  getUserAvatar(): string | null {
    return this.currentUser?.profile_picture || null;
  }

  /**
   * Get wallet balance
   */
  getWalletBalance(): string {
    return this.currentWallet?.balance || '0.00';
  }

  // ===== UTILITIES =====

  /**
   * Check if user has completed profile
   */
  hasCompleteProfile(): boolean {
    if (!this.currentUser) return false;
    
    return !!(
      this.currentUser.name &&
      this.currentUser.phone_number &&
      this.currentUser.email &&
      this.currentUser.birthdate
    );
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    await this.clearAuth();
  }
}

export default UserService;
