import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createRecaptchaVerifier, sendOTP, verifyOTP } from '../services/firebaseAuth';

export default function SignupFirebaseScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const otpInputs = useRef<TextInput[]>([]);
  const recaptchaVerifierRef = useRef<any>(null);

  useEffect(() => {
    let interval: any;
    if (showOtp && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [showOtp, timer]);

  // Initialize reCAPTCHA verifier
  useEffect(() => {
    // For web, we need to create a recaptcha verifier
    // For mobile, this might not be needed
    if (Platform.OS === 'web') {
      try {
        recaptchaVerifierRef.current = createRecaptchaVerifier('recaptcha-container');
      } catch (error) {
        console.log('reCAPTCHA not available:', error);
      }
    }
  }, []);

  const handleSendOtpPress = async () => {
    if (phone.length !== 10) {
      Alert.alert('Invalid Phone', 'Please enter a valid 10-digit phone number');
      return;
    }

    try {
      setIsSending(true);
      
      // Format phone number with country code
      const formattedPhone = `+91${phone}`;
      
      // Send OTP using Firebase
      const success = await sendOTP(formattedPhone, recaptchaVerifierRef.current);
      
      if (success) {
        setShowOtp(true);
        setTimer(30);
        Alert.alert('Success', 'OTP sent successfully!');
      } else {
        Alert.alert('Error', 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyPress = async () => {
    const code = otp.join('');
    if (code.length !== 4) {
      Alert.alert('Invalid OTP', 'Please enter a valid 4-digit OTP');
      return;
    }

    try {
      setIsVerifying(true);
      
      // Verify OTP using Firebase
      const result = await verifyOTP(code);
      
      if (result.success && result.user) {
        Alert.alert('Success', 'Phone number verified successfully!', [
          {
            text: 'Continue',
            onPress: () => router.push('/InterestSelectionScreen')
          }
        ]);
      } else {
        Alert.alert('Error', result.error || 'Failed to verify OTP. Please try again.');
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      Alert.alert('Error', 'Failed to verify OTP. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleOtpChange = (value: string, idx: number) => {
    if (!/^[0-9]?$/.test(value)) {
      return;
    }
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

  const handleResendOtp = async () => {
    if (timer > 0) return;
    await handleSendOtpPress();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* reCAPTCHA container for web */}
      {Platform.OS === 'web' && (
        <div id="recaptcha-container" style={{ position: 'absolute', top: 0, left: 0 }} />
      )}

      <View style={styles.content}>
        <Text style={styles.title}>Welcome to Raze</Text>
        <Text style={styles.subtitle}>Enter your phone number to continue</Text>

        <View style={styles.phoneInputContainer}>
          <Text style={styles.countryCode}>+91</Text>
          <TextInput
            style={styles.phoneInput}
            placeholder="Enter phone number"
            placeholderTextColor="#888"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={10}
          />
        </View>

        <TouchableOpacity
          style={styles.otpButton}
          disabled={phone.length !== 10 || isSending}
          onPress={handleSendOtpPress}
        >
          <LinearGradient
            colors={['#1CB5FC', '#53E0CF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.gradientButton, styles.sendOtpButton]}
          >
            <Text style={styles.otpText}>
              {isSending ? 'Sending...' : 'Send OTP'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {showOtp && (
          <View style={styles.otpModal}>
            <Text style={styles.otpTitle}>Enter OTP</Text>
            <Text style={styles.otpSubtitle}>
              We've sent a 4-digit code to +91 {phone}
            </Text>

            <View style={styles.otpInputContainer}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={(ref) => {
                    if (ref) otpInputs.current[idx] = ref;
                  }}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(value) => handleOtpChange(value, idx)}
                  keyboardType="numeric"
                  maxLength={1}
                  onFocus={() => console.log(`OTP input ${idx} focused`)}
                />
              ))}
            </View>

            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>
                {timer > 0 ? `Resend in ${timer}s` : 'Didn\'t receive the code?'}
              </Text>
              {timer === 0 && (
                <TouchableOpacity onPress={handleResendOtp}>
                  <Text style={styles.resendText}>Resend</Text>
                </TouchableOpacity>
              )}
            </View>

            <TouchableOpacity
              style={styles.otpModalButton}
              onPress={handleVerifyPress}
              disabled={otp.join('').length !== 4 || isVerifying}
            >
              <LinearGradient
                colors={["#1CB5FC", "#53E0CF"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.otpModalGradientButton}
              >
                <Text style={styles.otpModalButtonText}>
                  {isVerifying ? 'Verifying...' : 'Verify OTP'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 100,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 40,
    textAlign: 'center',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 30,
    width: '100%',
    maxWidth: 300,
  },
  countryCode: {
    color: '#fff',
    fontSize: 18,
    marginRight: 10,
  },
  phoneInput: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
    paddingVertical: 16,
  },
  otpButton: {
    width: '100%',
    maxWidth: 300,
  },
  gradientButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  sendOtpButton: {
    backgroundColor: 'transparent',
  },
  otpText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  otpModal: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    padding: 24,
    marginTop: 30,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
  },
  otpTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  otpSubtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 30,
    textAlign: 'center',
  },
  otpInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 30,
  },
  otpInput: {
    width: 60,
    height: 60,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 24,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#333',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  timerText: {
    color: '#888',
    fontSize: 14,
    marginRight: 10,
  },
  resendText: {
    color: '#1CB5FC',
    fontSize: 14,
    fontWeight: '600',
  },
  otpModalButton: {
    width: '100%',
  },
  otpModalGradientButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  otpModalButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
}); 