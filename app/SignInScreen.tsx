import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, ActivityIndicator } from 'react-native';
import { sendOTP, verifyOTP, resendOTP, AuthResponse } from '../services/authService';

export default function SignInScreen() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  // OTP modal logic
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const otpInputs = useRef<(TextInput | null)[]>([]);
  
  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);

  React.useEffect(() => {
    let interval: any;
    if (showOtp && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [showOtp, timer]);

  const handleOtpChange = (value: string, idx: number) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    if (value && idx < 3) {
      otpInputs.current[idx + 1]?.focus();
    }
    if (!value && idx > 0) {
      otpInputs.current[idx - 1]?.focus();
    }
  };

  // Authentication handlers
  const handleSkip = () => {
    router.push('/onboarding');
  };
  
  const handleSendOtp = async () => {
    if (!name || !age || !email || !phone) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    if (phone.length !== 10) {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
      return;
    }
    
    setIsLoading(true);
    try {
      const response = await sendOTP(phone);
      if (response.success) {
        setShowOtp(true);
        setTimer(30);
      } else {
        Alert.alert('Error', response.error || 'Failed to send OTP');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 4) {
      Alert.alert('Error', 'Please enter the complete OTP');
      return;
    }
    
    setIsOtpLoading(true);
    try {
      const userData = { name, age, email, phone };
      const response = await verifyOTP(otpCode, userData);
      
      if (response.success) {
        Alert.alert('Success', 'Authentication successful!', [
          { text: 'OK', onPress: () => router.push('/onboarding') }
        ]);
      } else {
        Alert.alert('Error', response.error || 'Invalid OTP');
      }
    } catch (error) {
      Alert.alert('Error', 'Authentication failed. Please try again.');
    } finally {
      setIsOtpLoading(false);
    }
  };
  
  const handleResendOtp = async () => {
    if (timer > 0) return;
    
    setIsLoading(true);
    try {
      const response = await resendOTP(phone);
      if (response.success) {
        setTimer(30);
        Alert.alert('Success', 'OTP resent successfully!');
      } else {
        Alert.alert('Error', response.error || 'Failed to resend OTP');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handlePrivacyPolicy = () => {
    // Navigate to privacy policy or open web view
    Alert.alert('Privacy Policy', 'Privacy policy will be shown here');
  };

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skip} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Title and Subtitle */}
      <View style={styles.headerSection}>
        <Text style={styles.title}>Create new account</Text>
        <Text style={styles.subtitle}>Tell us about you</Text>
      </View>

      {/* Input Fields */}
      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#7D7D7D"
          value={name}
          onChangeText={setName}
        />
        <Text style={styles.inputLabel}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="Age"
          placeholderTextColor="#7D7D7D"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />
        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#7D7D7D"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <View style={styles.phoneRow}>
          <View style={styles.countryCodeContainer}>
            <Text style={styles.countryCodeText}>+91</Text>
          </View>
          <TextInput
            style={[styles.input, { flex: 1, marginTop: 5 }]}
            placeholder="Mobile number"
            placeholderTextColor="#7D7D7D"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>
      </View>

      {/* Send OTP Button */}
      <TouchableOpacity 
        style={[styles.otpButton, isLoading && styles.disabledButton]} 
        onPress={handleSendOtp}
        disabled={isLoading}
      >
        <LinearGradient
          colors={["#1CB5FC", "#53E0CF"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.otpText}>Send OTP</Text>
          )}
        </LinearGradient>
      </TouchableOpacity>

      {/* Privacy Policy */}
      <Text style={styles.privacyText}>
        By clicking the &quot;sign up&quot; button, you accept the terms of the{' '}
        <Text style={styles.privacyLink} onPress={handlePrivacyPolicy}>Privacy Policy</Text>
      </Text>

      {/* Bottom Sign In Text */}
      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Already have an account? </Text>
        <TouchableOpacity style={styles.signInButton} onPress={() => router.push('/SignInScreen')}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
      </View>

      {/* Page Indicator */}
      <View style={styles.pageIndicatorContainer}>
        <View style={styles.pageIndicatorActive} />
        <View style={styles.pageIndicatorInactive} />
      </View>

      {/* OTP Modal */}
      {showOtp && (
        <View style={styles.otpOverlay} pointerEvents="box-none">
          <View style={styles.otpModal} pointerEvents="auto">
            <Text style={styles.otpModalTitle}>Enter the password from the SMS</Text>
            <View style={styles.otpModalInputsRow}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={(el) => {
                    otpInputs.current[idx] = el;
                  }}
                  style={styles.otpModalInput}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={v => handleOtpChange(v, idx)}
                  autoFocus={idx === 0}
                />
              ))}
            </View>
            <TouchableOpacity 
              style={[styles.otpModalButton, isOtpLoading && styles.disabledButton]} 
              onPress={handleSignIn}
              disabled={isOtpLoading}
            >
              <LinearGradient
                colors={["#1CB5FC", "#53E0CF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.otpModalGradientButton}
              >
                {isOtpLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.otpModalButtonText}>Sign up</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowOtp(false)}>
              <Text style={styles.otpModalChangeNumber}>Change number</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleResendOtp} disabled={timer > 0}>
              <Text style={[styles.otpModalResend, timer > 0 && styles.disabledText]}>
                Resend ({timer > 0 ? `0:${timer.toString().padStart(2, '0')}` : '00:00'})
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  skip: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
    zIndex: 2,
  },
  skipText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400',
  },
  headerSection: {
    marginTop: 40,
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 24,
  },
  inputSection: {
    marginBottom: 24,
  },
  inputLabel: {
    color: '#7D7D7D',
    fontSize: 12,
    marginBottom: 4,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#7D7D7D',
    borderRadius: 8,
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    height: 48,
    justifyContent: 'center',
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 12,
  },
  countryCodeContainer: {
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#7D7D7D',
    borderRadius: 8,
    width: 60,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  countryCodeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400',
  },
  phoneInput: {
    flex: 1,
    marginTop: 5,
  },
  otpButton: {
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
    marginTop: 56,
    marginBottom: 12,
  },
  gradientButton: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 8,
    width: '100%',
  },
  otpText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  disabledButton: {
    opacity: 0.6,
  },
  disabledText: {
    opacity: 0.5,
  },
  privacyText: {
    color: '#888',
    fontSize: 11,
    marginBottom: 18,
    marginLeft: 2,
    marginTop: 8,
  },
  privacyLink: {
    color: '#fff',
    textDecorationLine: 'none',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 40,
  },
  bottomText: {
    color: '#888',
    fontSize: 12,
  },
  signInButton: {
    // No text styles here, only use for TouchableOpacity
  },
  signInText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  pageIndicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  pageIndicatorActive: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1CB5FC',
    marginHorizontal: 2,
  },
  pageIndicatorInactive: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#222',
    marginHorizontal: 2,
  },
  signupLinkText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 10,
  },
  otpOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  otpModal: {
    backgroundColor: '#1D1D1E',
    borderRadius: 18,
    padding: 16,
    width: 375,
    height: 283,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  otpModalTitle: {
    color: '#637394',
    fontSize: 12,
    marginBottom: 18,
    textAlign: 'center',
  },
  otpModalInputsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  otpModalInput: {
    width: 79.75,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#1D1D1E',
    color: '#fff',
    fontSize: 22,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#464646',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  otpModalButton: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 14,
  },
  otpModalGradientButton: {
    width: 337,
    height: 60,
    alignItems: 'center',
    borderRadius: 10,
    alignSelf: 'center',
    paddingVertical: 16,
    paddingHorizontal: 0,
  },
  otpModalButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
  otpModalChangeNumber: {
    color: '#637394',
    fontSize: 14,
    marginBottom: 6,
    textAlign: 'center',
  },
  otpModalResend: {
    color: '#637394',
    fontSize: 13,
    textAlign: 'center',
  },
});

export const screen = {
  options: {
    headerShown: false,
  },
};