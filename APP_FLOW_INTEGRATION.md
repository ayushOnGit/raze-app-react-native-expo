# Raze App - Complete Flow & API Integration Guide

## 🎯 **Overview**

This document outlines the complete app flow, API integration, and data persistence for the Raze app. The app uses Firebase Phone Authentication on the frontend and integrates with a Django backend for all business logic and data storage.

## 🔐 **Authentication Flow**

### 1. **User Sign Up/Sign In**
```
User enters phone number → Firebase sends OTP → User verifies OTP → 
Firebase returns ID token → Backend verifies Firebase token → 
Backend issues JWT → App stores JWT → User is authenticated
```

### 2. **Data Persistence for Logged-in Users**
- ✅ **Firebase Auth State**: Handles phone verification
- ✅ **Backend JWT**: 30-day expiry, used for all API calls
- ✅ **AsyncStorage**: JWT token, user profile, wallet data
- ✅ **Database**: Complete user profile, wallet, orders, tickets

### 3. **Session Management**
- JWT tokens are automatically included in all authenticated API calls
- User data is cached locally for offline access
- Automatic token refresh and session validation

## 🗄️ **Backend Data Models**

### **User Model**
```python
- user_id (Primary Key)
- uid (Firebase UID)
- auth_backend ("firebase", "otp", "native")
- name, email, phone_number, birthdate
- is_onboarded (boolean)
- profile_picture, allow_app_notification
- date_joined
```

### **Wallet Model**
```python
- wallet_id (Primary Key)
- user (OneToOne with User)
- balance (Decimal)
- can_receive_payments (boolean)
```

### **Event Model**
```python
- event_id (UUID)
- name, description, hero_image
- start_date, end_date, sale_start, sale_end
- cities, categories, artists
- price_start, price_end
- is_active, is_featured
```

### **Order & Cart Models**
```python
- Cart: Temporary storage for user selections
- Order: Final confirmed bookings
- Product: Event tickets with pricing
- Ticket: Individual tickets with QR codes
```

## 🔄 **Complete App Flow**

### **Phase 1: Authentication & Onboarding**
1. **Phone Number Input** → Firebase OTP
2. **OTP Verification** → Firebase ID token
3. **Backend Verification** → JWT token
4. **Profile Completion** → Name, email, birthdate
5. **Onboarding Complete** → User marked as onboarded

### **Phase 2: Event Discovery**
1. **Fetch Events** → From backend with caching
2. **Categories & Cities** → Filter and browse
3. **Search Events** → By name, artist, description
4. **Event Details** → Full event information

### **Phase 3: Booking & Payment**
1. **Select Event** → Choose tickets/products
2. **Create Cart** → Temporary storage
3. **Payment Processing** → Razorpay integration
4. **Order Confirmation** → Generate tickets & QR codes
5. **Ticket Delivery** → Digital tickets with QR codes

### **Phase 4: User Management**
1. **Profile Updates** → Modify personal information
2. **Wallet Management** → Check balance, recharge
3. **Order History** → View past bookings
4. **Ticket Management** → Access QR codes, cancel tickets

## 🌐 **API Endpoints**

### **Authentication**
```
POST /api/base/otp/verify_firebase/ - Verify Firebase token
POST /api/base/otp/send_otp/ - Send OTP (alternative)
POST /api/base/otp/verify_otp/ - Verify OTP (alternative)
```

### **User Management**
```
GET  /api/base/users/me/ - Get user profile
PATCH /api/base/users/update_me/ - Update profile
GET  /api/base/users/my_wallet/ - Get user wallet
```

### **Events**
```
GET /api/events/ - Get all events
GET /api/events/{id}/ - Get event by ID
GET /api/event-categories/ - Get categories
GET /api/event-cities/ - Get cities
```

### **Booking & Orders**
```
POST /api/carts/ - Create cart
GET  /api/carts/ - Get user carts
PATCH /api/carts/{id}/ - Update cart
POST /api/orders/ - Create order
GET  /api/orders/ - Get user orders
GET  /api/orders/{id}/ - Get order details
```

### **Wallet & Payments**
```
POST /api/wallet/recharge/ - Recharge wallet
GET  /api/base/wallet/transaction/ - Get transactions
POST /api/razorpay/create-order/ - Create payment
POST /api/razorpay/verify-payment/ - Verify payment
```

## 📱 **Frontend Services**

### **1. API Service (`apiService.ts`)**
- Centralized API communication
- Automatic JWT token inclusion
- Error handling and response parsing
- All backend endpoint definitions

### **2. User Service (`userService.ts`)**
- User profile management
- Authentication state
- Wallet operations
- Local data caching

### **3. Event Service (`eventService.ts`)**
- Event fetching and caching
- Category and city management
- Search and filtering
- Offline data access

### **4. Auth Service (`authService.ts`)**
- Firebase phone authentication
- OTP handling
- Backend integration
- Session management

## 💾 **Data Persistence Strategy**

### **Local Storage (AsyncStorage)**
```
jwt_token: Backend JWT for API calls
user_profile: Cached user profile
user_wallet: Cached wallet information
user_uid: Firebase UID
user_phone: User's phone number
```

### **Backend Database**
- **User Profile**: Complete user information
- **Authentication**: Firebase UID mapping
- **Wallet**: Balance and transaction history
- **Events**: All event data and metadata
- **Orders**: Complete booking history
- **Tickets**: QR codes and ticket details

### **Caching Strategy**
- **Events**: 5-minute cache with offline fallback
- **User Profile**: Persistent cache with server sync
- **Wallet**: Real-time updates with local backup
- **Categories/Cities**: Long-term cache

## 🔒 **Security & Privacy**

### **Authentication Security**
- Firebase Phone Auth for phone verification
- JWT tokens with 30-day expiry
- Secure token storage in AsyncStorage
- Automatic token inclusion in API calls

### **Data Privacy**
- User data stored securely in backend
- Local caching for offline access
- Automatic data synchronization
- Secure payment processing

## 🚀 **Implementation Steps**

### **Step 1: Backend Setup**
1. ✅ Django backend with all models
2. ✅ Firebase integration configured
3. ✅ JWT authentication system
4. ✅ API endpoints for all operations

### **Step 2: Frontend Services**
1. ✅ API service with all endpoints
2. ✅ User service for profile management
3. ✅ Event service for data fetching
4. ✅ Authentication service integration

### **Step 3: UI Integration**
1. 🔄 Connect services to UI components
2. 🔄 Implement data loading states
3. 🔄 Add error handling and retry logic
4. 🔄 Implement offline-first experience

### **Step 4: Testing & Optimization**
1. 🔄 Test all API integrations
2. 🔄 Optimize caching strategies
3. 🔄 Add performance monitoring
4. 🔄 Implement error tracking

## 📊 **Data Flow Diagram**

```
User App → Firebase Auth → Backend API → Database
    ↓           ↓            ↓           ↓
AsyncStorage ← JWT Token ← User Data ← Persistent Storage
    ↓           ↓            ↓           ↓
Offline Cache ← Profile ← Wallet ← Orders/Tickets
```

## 🎯 **Key Benefits**

1. **Complete Data Persistence**: All user data maintained in database
2. **Offline-First Experience**: Cached data for offline access
3. **Real-Time Sync**: Automatic data synchronization
4. **Secure Authentication**: Firebase + JWT security
5. **Scalable Architecture**: Service-based architecture
6. **Performance Optimized**: Smart caching and data management

## 🔧 **Development Commands**

### **Start Backend**
```bash
cd raze-backend
python manage.py runserver
```

### **Start Frontend**
```bash
cd raze-app
npm start
```

### **API Documentation**
```
http://localhost:8000/swagger/
http://localhost:8000/redoc/
```

## 📝 **Next Steps**

1. **Test API Integration**: Verify all endpoints work correctly
2. **UI Component Updates**: Connect services to existing components
3. **Error Handling**: Implement comprehensive error handling
4. **Performance Testing**: Optimize data loading and caching
5. **User Testing**: Test complete user journey end-to-end

## 🆘 **Troubleshooting**

### **Common Issues**
1. **JWT Token Expired**: Automatic token refresh needed
2. **API Connection Failed**: Check backend server status
3. **Data Not Syncing**: Verify authentication headers
4. **Cache Issues**: Clear app data and restart

### **Debug Tools**
1. **Backend Logs**: Check Django server logs
2. **Frontend Console**: React Native debug console
3. **API Testing**: Use Swagger UI for endpoint testing
4. **Network Tab**: Monitor API requests and responses

---

This integration provides a robust, scalable foundation for the Raze app with complete data persistence, offline capabilities, and seamless user experience.
