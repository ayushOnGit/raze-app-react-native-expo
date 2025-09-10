# Firebase Authentication Integration

This document explains how the Firebase authentication is integrated with your Raze app and Django backend.

## Overview

The authentication system uses Firebase Phone Authentication on the frontend and integrates with your Django backend to:
1. Send OTP via Firebase
2. Verify OTP with Firebase
3. Exchange Firebase ID token for backend JWT
4. Manage user sessions

## Architecture

```
React Native App → Firebase Phone Auth → Django Backend
     ↓                    ↓                ↓
  UI Components    OTP Verification   JWT Token
```

## Files Structure

- `services/authService.ts` - Main authentication service
- `services/apiService.ts` - Backend API communication
- `contexts/AuthContext.tsx` - Authentication state management
- `app/SignInScreen.tsx` - Updated sign-in UI with auth logic
- `constants/firebase.ts` - Firebase configuration

## How It Works

### 1. Send OTP
- User enters phone number and personal details
- App calls Firebase Phone Auth to send OTP
- Firebase sends SMS to the phone number

### 2. Verify OTP
- User enters the 4-digit OTP code
- App verifies OTP with Firebase
- Firebase returns user credentials

### 3. Backend Integration
- App gets Firebase ID token from user
- Sends ID token to Django backend
- Backend verifies Firebase token and issues JWT
- App stores JWT for future API calls

## Configuration

### Firebase Setup
Make sure your Firebase configuration in `constants/firebase.ts` is correct:
- API Key
- Auth Domain
- Project ID
- Other Firebase settings

### Backend URL
Update the API base URL in `services/apiService.ts`:
```typescript
const API_BASE_URL = 'http://your-backend-url:8000';
```

## Usage

### In Components
```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <SignInScreen />;
  
  return <AuthenticatedContent user={user} />;
}
```

### Authentication Functions
```typescript
import { sendOTP, verifyOTP, signOutUser } from '../services/authService';

// Send OTP
const response = await sendOTP(phoneNumber);

// Verify OTP
const authResult = await verifyOTP(otpCode, userData);

// Sign out
await signOutUser();
```

## Security Features

1. **Phone Number Validation** - Ensures valid 10-digit Indian numbers
2. **OTP Expiry** - 30-second countdown timer
3. **Rate Limiting** - Prevents spam OTP requests
4. **JWT Tokens** - Secure backend authentication
5. **Firebase Security** - Google's secure authentication service

## Error Handling

The system handles various error scenarios:
- Invalid phone numbers
- Failed OTP delivery
- Incorrect OTP codes
- Network failures
- Backend errors

## Testing

### Test Phone Numbers
Firebase provides test phone numbers for development:
- `+1 650-555-1234` with code `123456`

### Debug Mode
In development, you can see detailed logs in the console for debugging authentication flow.

## Troubleshooting

### Common Issues

1. **OTP not received**
   - Check phone number format
   - Verify Firebase configuration
   - Check network connectivity

2. **Backend connection failed**
   - Ensure Django server is running
   - Check API base URL
   - Verify CORS settings

3. **Firebase initialization error**
   - Check Firebase config
   - Ensure proper app initialization

### Debug Steps

1. Check console logs for error messages
2. Verify Firebase project settings
3. Test backend endpoints directly
4. Check network requests in React Native debugger

## Future Enhancements

- [ ] Add biometric authentication
- [ ] Implement social login (Google, Apple)
- [ ] Add email verification
- [ ] Implement password-based auth as fallback
- [ ] Add multi-factor authentication
- [ ] Implement session management
- [ ] Add offline authentication support

## Support

For issues related to:
- **Firebase**: Check Firebase console and documentation
- **Backend**: Check Django logs and API responses
- **Frontend**: Check React Native console and network requests
