import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from 'firebase/auth';
import { auth } from '../constants/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getStoredUserData, hasStoredAuth } from '../services/authService';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasStoredAuthData: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasStoredAuthData, setHasStoredAuthData] = useState(false);

  useEffect(() => {
    const checkAuthState = async () => {
      try {
        // Check if we have stored auth data
        const storedAuth = await hasStoredAuth();
        setHasStoredAuthData(storedAuth);
        
        // Listen to Firebase auth state changes
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          setUser(user);
          setIsLoading(false);
        });

        return unsubscribe;
      } catch (error) {
        console.error('Error checking auth state:', error);
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    hasStoredAuthData,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
