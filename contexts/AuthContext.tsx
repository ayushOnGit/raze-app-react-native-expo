import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import twilioAuthService from '../services/twilioAuthService';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  isVerified: boolean;
  wallet: number;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (token: string, userData: User) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      
      // Check if user is authenticated
      const isAuth = await twilioAuthService.isAuthenticated();
      
      if (isAuth) {
        // Get stored user data
        const userData = await twilioAuthService.getStoredUserData();
        if (userData) {
          setUser(userData);
          setIsAuthenticated(true);
          console.log('✅ User authenticated:', userData.phone);
        }
      }
    } catch (error) {
      console.error('❌ Auth initialization error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (token: string, userData: User) => {
    try {
      setUser(userData);
      setIsAuthenticated(true);
      console.log('✅ User logged in:', userData.phone);
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await twilioAuthService.logout();
      setUser(null);
      setIsAuthenticated(false);
      console.log('✅ User logged out');
    } catch (error) {
      console.error('❌ Logout error:', error);
      throw error;
    }
  };

  const refreshUser = async () => {
    try {
      const result = await twilioAuthService.getCurrentUser();
      if (result.success && result.data?.user) {
        setUser(result.data.user);
        console.log('✅ User data refreshed');
      }
    } catch (error) {
      console.error('❌ Refresh user error:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export the context (optional, for advanced use cases)
export default AuthContext;

/**
 * 🔐 AUTHENTICATION CONTEXT
 * 
 * This context provides global authentication state management:
 * 
 * ✅ Features:
 *    - Global user state
 *    - Automatic authentication checking
 *    - Token and user data management
 *    - Login/logout functionality
 * 
 * ✅ Usage:
 *    1. Wrap your app with <AuthProvider>
 *    2. Use useAuth() hook in components
 *    3. Access user, isAuthenticated, login, logout
 * 
 * Example:
 * const { user, isAuthenticated, login, logout } = useAuth();
 */
