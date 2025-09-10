import AsyncStorage from '@react-native-async-storage/async-storage';

// API base URL - change this to your backend URL
const API_BASE_URL = 'http://10.0.2.2:5000/api'; // Android emulator
// const API_BASE_URL = 'http://localhost:5000/api'; // iOS simulator/web

// Common headers for API requests
const getHeaders = async (includeAuth = false) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    // Add JWT token if available
    const token = await AsyncStorage.getItem('jwt_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// Generic API request function
const apiRequest = async (endpoint: string, options: RequestInit = {}, requireAuth = false) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = await getHeaders(requireAuth);
    
    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// API methods
export const apiService = {
  // ===== AUTHENTICATION =====
  
  // Register new user
  register: async (userData: { name: string; email: string; phone: string; password: string; dateOfBirth?: string }) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Login with email and password
  login: async (email: string, password: string) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Login with phone number
  phoneLogin: async (phone: string) => {
    return apiRequest('/auth/phone-login', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
  },

  // ===== FIREBASE AUTHENTICATION =====
  
  // Verify Firebase ID token with backend
  verifyFirebaseToken: async (idToken: string) => {
    return apiRequest('/auth/firebase/verify', {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });
  },

  // Verify Firebase phone authentication
  verifyFirebasePhone: async (idToken: string) => {
    return apiRequest('/auth/firebase/phone', {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });
  },

  // Get current user profile
  getProfile: async () => {
    return apiRequest('/auth/me', {}, true);
  },

  // Update user profile
  updateProfile: async (userData: any) => {
    return apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }, true);
  },

  // Refresh JWT token
  refreshToken: async () => {
    return apiRequest('/auth/refresh', {
      method: 'POST',
    }, true);
  },

  // ===== EVENTS =====
  
  // Get all events
  getEvents: async (params?: any) => {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return apiRequest(`/events${queryString}`, {}, true);
  },

  // Get single event
  getEvent: async (eventId: string) => {
    return apiRequest(`/events/${eventId}`, {}, true);
  },

  // Get event categories
  getEventCategories: async () => {
    return apiRequest('/events/categories', {}, true);
  },

  // Get event cities
  getEventCities: async () => {
    return apiRequest('/events/cities', {}, true);
  },

  // ===== BOOKINGS =====
  
  // Create booking
  createBooking: async (bookingData: { eventId: string; tickets: any[]; attendeeDetails: any }) => {
    return apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    }, true);
  },

  // Get user bookings
  getUserBookings: async (params?: any) => {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return apiRequest(`/bookings${queryString}`, {}, true);
  },

  // Get single booking
  getBooking: async (bookingId: string) => {
    return apiRequest(`/bookings/${bookingId}`, {}, true);
  },

  // Cancel booking
  cancelBooking: async (bookingId: string, reason?: string) => {
    return apiRequest(`/bookings/${bookingId}/cancel`, {
      method: 'PUT',
      body: JSON.stringify({ reason }),
    }, true);
  },

  // Check-in with QR code
  checkIn: async (bookingId: string, qrCode: string) => {
    return apiRequest(`/bookings/${bookingId}/check-in`, {
      method: 'POST',
      body: JSON.stringify({ qrCode }),
    }, true);
  },

  // ===== PAYMENTS =====
  
  // Create Razorpay order
  createRazorpayOrder: async (bookingId: string) => {
    return apiRequest('/payments/create-order', {
      method: 'POST',
      body: JSON.stringify({ bookingId }),
    }, true);
  },

  // Verify Razorpay payment
  verifyRazorpayPayment: async (paymentData: { bookingId: string; razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }) => {
    return apiRequest('/payments/verify', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }, true);
  },

  // Get payment status
  getPaymentStatus: async (bookingId: string) => {
    return apiRequest(`/payments/status/${bookingId}`, {}, true);
  },

  // Process refund
  processRefund: async (bookingId: string, reason?: string) => {
    return apiRequest('/payments/refund', {
      method: 'POST',
      body: JSON.stringify({ bookingId, reason }),
    }, true);
  },

  // ===== USER MANAGEMENT =====
  
  // Get user wallet
  getWallet: async () => {
    return apiRequest('/users/wallet', {}, true);
  },

  // Add funds to wallet
  addFunds: async (amount: number, paymentMethod: string) => {
    return apiRequest('/users/wallet/add-funds', {
      method: 'POST',
      body: JSON.stringify({ amount, paymentMethod }),
    }, true);
  },

  // Get user statistics
  getUserStats: async () => {
    return apiRequest('/users/stats', {}, true);
  },

  // ===== HEALTH CHECK =====
  
  // Check API health
  healthCheck: async () => {
    return apiRequest('/health');
  },
};

export default apiService;
