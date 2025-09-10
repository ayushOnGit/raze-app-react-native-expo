# Firebase Authentication Setup Guide

This guide will help you set up Firebase Authentication with Phone OTP in your React Native app.

## Prerequisites

- Firebase project created in [Firebase Console](https://console.firebase.google.com/)
- React Native/Expo project

## Step 1: Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click on the gear icon ⚙️ next to "Project Overview"
4. Select "Project settings"
5. Scroll down to "Your apps" section
6. Click on the web app icon (</>) to add a web app
7. Give it a name (e.g., "Raze App Web")
8. Copy the configuration object

## Step 2: Update Firebase Configuration

Open `constants/firebase.ts` and replace the placeholder values with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-actual-messaging-sender-id",
  appId: "your-actual-app-id"
};
```

## Step 3: Enable Phone Authentication

1. In Firebase Console, go to "Authentication" → "Sign-in method"
2. Click on "Phone" provider
3. Enable it and save
4. (Optional) Add test phone numbers for development

## Step 4: Install Dependencies

The Firebase package is already installed. If you need to reinstall:

```bash
npm install firebase
```

## Step 5: Usage

### Option 1: Use the New Firebase Component

Import and use the new Firebase-based signup component:

```typescript
import SignupFirebaseScreen from './app/signupFirebase';

// Use this component instead of the microservice-based one
```

### Option 2: Integrate Firebase into Existing Component

Update your existing `app/signup.tsx` to use Firebase:

```typescript
import { sendOTP, verifyOTP } from '../services/firebaseAuth';

// Replace the existing OTP functions with Firebase ones
const handleSendOtpPress = async () => {
  if (phone.length !== 10) return;
  
  try {
    setIsSending(true);
    const success = await sendOTP(`+91${phone}`);
    if (success) {
      setShowOtp(true);
      setTimer(30);
    }
  } catch (error) {
    Alert.alert('Error', 'Failed to send OTP');
  } finally {
    setIsSending(false);
  }
};

const handleVerifyPress = async () => {
  const code = otp.join('');
  if (code.length !== 4) return;
  
  try {
    setIsVerifying(true);
    const result = await verifyOTP(code);
    if (result.success) {
      router.push('/InterestSelectionScreen');
    } else {
      Alert.alert('Error', result.error || 'Verification failed');
    }
  } catch (error) {
    Alert.alert('Error', 'Verification failed');
  } finally {
    setIsVerifying(false);
  }
};
```

## Step 6: Test the Setup

1. Start your app
2. Navigate to the signup screen
3. Enter a phone number
4. Click "Send OTP"
5. Check the console for any errors
6. Verify the OTP flow works

## Troubleshooting

### Common Issues

1. **"Firebase App named '[DEFAULT]' already exists"**
   - This usually means Firebase is initialized multiple times
   - Check that you're only importing from `constants/firebase.ts`

2. **"reCAPTCHA not available"**
   - This is normal for mobile apps
   - reCAPTCHA is only needed for web

3. **"Phone number format is invalid"**
   - Ensure phone numbers include country code (+91 for India)
   - Format: `+91XXXXXXXXXX`

4. **"Quota exceeded"**
   - Check your Firebase project's usage limits
   - Phone authentication has daily quotas

### Debug Mode

Enable debug logging by adding this to your Firebase config:

```typescript
// In constants/firebase.ts
if (__DEV__) {
  console.log('Firebase initialized in debug mode');
}
```

## Security Considerations

1. **API Key Exposure**: The API key in the config is safe to expose in client-side code
2. **Phone Number Validation**: Always validate phone numbers on the server side
3. **Rate Limiting**: Implement rate limiting for OTP requests
4. **User Verification**: Consider additional verification methods for production

## Production Deployment

1. **Environment Variables**: Use environment variables for different Firebase projects
2. **App Store Compliance**: Ensure your app complies with app store policies
3. **Analytics**: Enable Firebase Analytics for better insights
4. **Crash Reporting**: Enable Firebase Crashlytics for production monitoring

## Support

If you encounter issues:

1. Check the [Firebase Documentation](https://firebase.google.com/docs)
2. Review the [React Native Firebase Guide](https://rnfirebase.io/)
3. Check the Firebase Console for error logs
4. Verify your Firebase project settings

## Files Created/Modified

- `constants/firebase.ts` - Firebase configuration
- `services/firebaseAuth.ts` - Firebase authentication service
- `app/signupFirebase.tsx` - New Firebase-based signup component
- `FIREBASE_SETUP.md` - This setup guide

## Next Steps

1. Test the Firebase authentication flow
2. Integrate with your existing user management system
3. Add error handling and user feedback
4. Implement proper state management (Redux/Context)
5. Add loading states and better UX 