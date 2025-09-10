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
      headers['Authorization'] = `Bearer ${token}`; // Backend expects 'Authorization' header
    }
  }
  
  return headers;
};

// Generic API request function
const apiRequest = async (
  endpoint: string,
  options: RequestInit = {},
  includeAuth = false
) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = await getHeaders(includeAuth);
    
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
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

  // Refresh JWT token
  refreshToken: async () => {
    return apiRequest('/auth/refresh', {
      method: 'POST',
    }, true);
  },

  // ===== USER MANAGEMENT =====
  
  // Get user profile
  getUserProfile: async () => {
    return apiRequest('/auth/me', {}, true);
  },

  // Update user profile
  updateUserProfile: async (userData: any) => {
    return apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }, true);
  },

  // Get user wallet
  getUserWallet: async () => {
    return apiRequest('/users/wallet', {}, true);
  },

  // ===== EVENTS =====
  
  // Get all events
  getEvents: async (params?: any) => {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    return apiRequest(`/events${queryString}`, {}, true);
  },

  // Get event by ID
  getEventById: async (eventId: string) => {
    return apiRequest(`/events/${eventId}`, {}, true);
  },

  // Get event categories
  getEventCategories: async () => {
    return apiRequest('/events/categories', {}, true);
  },

  // Get top cities
  getTopCities: async () => {
    return apiRequest('/events/cities', {}, true);
  },

  // ===== BOOKING & ORDERS =====
  
  // Create cart
  createCart: async (productId: number, quantity: number) => {
    return apiRequest('/api/carts/', {
      method: 'POST',
      body: JSON.stringify({
        product: productId,
        quantity: quantity
      }),
    }, true);
  },

  // Get user carts
  getUserCarts: async () => {
    return apiRequest('/api/carts/', {}, true);
  },

  // Update cart
  updateCart: async (cartId: number, data: any) => {
    return apiRequest(`/api/carts/${cartId}/`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }, true);
  },

  // Create order from cart
  createOrder: async (cartId: number, paymentData?: any) => {
    return apiRequest('/api/orders/', {
      method: 'POST',
      body: JSON.stringify({
        cart: cartId,
        ...paymentData
      }),
    }, true);
  },

  // Get user orders
  getUserOrders: async () => {
    return apiRequest('/api/orders/', {}, true);
  },

  // Get order by ID
  getOrderById: async (orderId: number) => {
    return apiRequest(`/api/orders/${orderId}/`, {}, true);
  },

  // ===== TICKETS =====
  
  // Get tickets for order
  getOrderTickets: async (orderId: number) => {
    return apiRequest(`/api/orders/${orderId}/tickets/`, {}, true);
  },

  // ===== PAYMENTS =====
  
  // Create Razorpay order
  createRazorpayOrder: async (orderData: any) => {
    return apiRequest('/api/razorpay/create-order/', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }, true);
  },

  // Verify Razorpay payment with external API
  verifyRazorpayPayment: async (paymentData: any) => {
    // Use external API for payment verification
    const response = await fetch('https://api.cirkle.live/api/razorpay/verify-payment/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  },

  // Generate QR codes for order after payment verification
  generateOrderQRCodes: async (orderId: number) => {
    return apiRequest(`/api/qr/generate-for-order/`, {
      method: 'POST',
      body: JSON.stringify({ order_id: orderId, generate_images: true }),
    }, true);
  },

  // Get QR codes for an order
  getOrderQRCodes: async (orderId: number) => {
    return apiRequest(`/api/qr/my_tickets/`, {}, true);
  },

  // Get user's order history
  getUserOrders: async () => {
    return apiRequest('/api/order/', {}, true);
  },

  // ===== WALLET =====
  
  // Recharge wallet
  rechargeWallet: async (amount: number) => {
    return apiRequest('/api/wallet/recharge/', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    }, true);
  },

  // Get wallet transactions
  getWalletTransactions: async () => {
    return apiRequest('/api/base/wallet/transaction/', {}, true);
  },

  // ===== UTILITIES =====
  
  // Health check
  healthCheck: async () => {
    return apiRequest('/api/health/');
  },

  // Get API documentation
  getApiDocs: async () => {
    return apiRequest('/swagger/');
  },
};

export default apiService;
