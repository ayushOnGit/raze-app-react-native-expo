import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { AuthProvider } from '../contexts/AuthContext';


export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    'Ruda-Regular': require('../assets/fonts/Ruda-Regular.ttf'),
    'Ruda-SemiBold': require('../assets/fonts/Ruda-SemiBold.ttf'),
  });

  if (!loaded) {
    return null;
  }

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <Stack>
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="SignInScreen" options={{ headerShown: false }} />
          <Stack.Screen name="InterestSelectionScreen" options={{ headerShown: false }} />
          <Stack.Screen name="ForYouCard" options={{ headerShown: false }} />
          <Stack.Screen name="ConcertDetailCard" options={{ headerShown: false }} />
          <Stack.Screen name="MoreInfoScreen" options={{ headerShown: false }} />
          <Stack.Screen name="CheckoutScreen" options={{ headerShown: false }} />
          <Stack.Screen name="TicketQRCodeScreen" options={{ headerShown: false }} />
          {/* <Stack.Screen name="PriceSelectorDemo" options={{ headerShown: false }} /> */}
          <Stack.Screen name="TicketBooking" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="RazorpayWebView" options={{ headerShown: false }} />
          <Stack.Screen name="PaymentSuccessScreen" options={{ headerShown: false }} />
          <Stack.Screen name="OrderHistoryScreen" options={{ headerShown: false }} />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}