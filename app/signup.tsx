import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { sendOTP, verifyOTP } from '../services/twilioAuthService';

export default function SignupScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']); // 4-digit OTP for development
  const [timer, setTimer] = useState(30);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationId, setVerificationId] = useState('');
  const [phoneAuthSupported, setPhoneAuthSupported] = useState(true);
  const otpInputs = useRef<TextInput[]>([]);

  useEffect(() => {
    // Check if phone auth is supported
    setPhoneAuthSupported(true);
  }, []);

  React.useEffect(() => {
    let interval: any;
    if (showOtp && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [showOtp, timer]);

  // Step 1: Send OTP using Firebase
  const callSendOtp = async (phoneNumber: string) => {
    try {
      console.log('📱 Sending OTP to:', phoneNumber);
      setIsSending(true);
      
      const response = await sendOTP(phoneNumber);
      if (response.success) {
        console.log('✅ OTP sent successfully');
        return true;
      } else {
        Alert.alert('Error', response.error || 'Failed to send OTP');
        return false;
      }
    } catch (error) {
      console.error('❌ Error sending OTP:', error);
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
      return false;
    } finally {
      setIsSending(false);
    }
  };

  // Step 2: Verify OTP with Firebase and get ID token
  const callVerifyOtp = async (phoneNumber: string, code: string) => {
    try {
      console.log('🔢 Verifying OTP:', code);
      setIsVerifying(true);
      
      const userData = {
        name: '', // You might want to add name field to signup
        age: '',
        email: '',
        phone: phoneNumber
      };
      
      const response = await verifyOTP(code, userData);
      if (response.success) {
        console.log('✅ OTP verified successfully');
        return {
          Jwt: response.jwt,
          success: true,
          message: 'Authentication successful'
        };
      } else {
        Alert.alert('Error', response.error || 'Invalid OTP');
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('❌ Error verifying OTP:', error);
      Alert.alert('Error', 'Failed to verify OTP. Please try again.');
      return { success: false, error: 'Verification failed' };
    } finally {
      setIsVerifying(false);
    }
  };

  // Step 3: Send Firebase ID token to Django backend
  const sendTokenToBackend = async (idToken: string) => {
    try {
      console.log('🔑 Sending Firebase ID token to backend');
      
      // The verifyOTP function already handles backend communication
      // This function is kept for future use if needed
      return {
        Jwt: idToken,
        success: true,
        message: 'Backend integration handled by verifyOTP'
      };
    } catch (error) {
      console.error('❌ Error with backend communication:', error);
      return { success: false, error: 'Backend communication failed' };
    }
  };

  const handleSendOtpPress = async () => {
    if (phone.length !== 10) {
      Alert.alert('Invalid Phone Number', 'Please enter a 10-digit phone number (e.g., 7291019063)');
      return;
    }
    
    // Validate that the phone number contains only digits
    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Invalid Phone Number', 'Phone number should contain only digits (0-9)');
      return;
    }
    
    const ok = await callSendOtp(phone);
    if (ok) {
      setShowOtp(true);
      setTimer(30);
    }
  };

  const handleOtpChange = (value: string, idx: number) => {
    if (!/^[0-9]?$/.test(value)) {
      return;
    }
    const newOtp = [...otp];
    newOtp[idx] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && idx < 3) { // 4-digit OTP (indices 0,1,2,3)
      otpInputs.current[idx + 1]?.focus();
    }
    // Auto-focus previous input on backspace
    if (!value && idx > 0) {
      otpInputs.current[idx - 1]?.focus();
    }
  };

  const handleVerifyPress = async () => {
    const code = otp.join('');
    if (code.length !== 4) return; // 4-digit OTP for development
    
    const result = await callVerifyOtp(phone, code);
    if (result) {
      router.push('/InterestSelectionScreen');
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;
    const ok = await callSendOtp(phone);
    if (ok) {
      setTimer(30);
      setOtp(['', '', '', '']); // Reset OTP inputs to 4 digits
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TouchableOpacity style={styles.skip} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      
      <View style={styles.topSection}>
        <Text style={styles.title}>Sign in to existing account</Text>
        <Text style={styles.subtitle}>welcome back</Text>
        
        <View style={styles.inputRow}>
          <View style={styles.countryCodeBox}>
            <Text style={styles.countryCodeText}>+91</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit number"
            placeholderTextColor="#666"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
        </View>
        <Text style={styles.phoneFormatHint}>
          Enter your 10-digit mobile number (e.g., 7291019063)
        </Text>
      </View>
      
      <View style={styles.bottomSection}>
        {!phoneAuthSupported && (
          <View style={styles.warningContainer}>
            <Text style={styles.warningText}>
              ⚠️ Phone authentication is not supported in this environment. Please use a mobile device.
            </Text>
          </View>
        )}
        
        {!showOtp ? (
          <TouchableOpacity
            style={[styles.otpButton, !phoneAuthSupported && styles.disabledButton]}
            disabled={phone.length !== 10 || isSending || !phoneAuthSupported}
            onPress={handleSendOtpPress}
          >
            <LinearGradient
              colors={phoneAuthSupported ? ['#1CB5FC', '#53E0CF'] : ['#666', '#666']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.gradientButton, styles.sendOtpButton]}
            >
              <Text style={styles.otpText}>
                {!phoneAuthSupported ? 'Not Supported' : (isSending ? 'Sending...' : 'Send OTP')}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : null}
        
        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Don't you have an account? </Text>
          <TouchableOpacity onPress={() => router.replace('/signup')}>
            <Text style={styles.signupLinkText}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {showOtp && (
        <View style={styles.otpOverlay} pointerEvents="box-none">
          <View style={styles.otpModal} pointerEvents="auto">
            <Text style={styles.otpModalTitle}>Enter the 4-digit code from SMS</Text>
            <View style={styles.otpModalInputsRow}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={el => {
                    if (el) {
                      otpInputs.current[idx] = el;
                    }
                  }}
                  style={[
                    styles.otpModalInput,
                    digit ? styles.otpModalInputFilled : {}
                  ]}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={v => handleOtpChange(v, idx)}
                  autoFocus={idx === 0}
                  editable={true}
                  selectTextOnFocus={true}
                  contextMenuHidden={false}
                  placeholder="0"
                  placeholderTextColor="#666"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onKeyPress={({nativeEvent}) => {
                    if (nativeEvent.key === 'Backspace' && !digit && idx > 0) {
                      otpInputs.current[idx - 1]?.focus();
                    }
                  }}
                />
              ))}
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
                  {isVerifying ? 'Verifying...' : 'Sign In'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowOtp(false)}>
              <Text style={styles.otpModalChangeNumber}>Change number</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={handleResendOtp}
              disabled={timer > 0}
            >
              <Text style={[
                styles.otpModalResend,
                timer > 0 ? { color: '#666' } : { color: '#1CB5FC' }
              ]}>
                {timer > 0 ? `Resend (0:${timer.toString().padStart(2, '0')})` : 'Resend OTP'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

export const screen = {
  options: {
    headerShown: false,
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
  },
  skip: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 2,
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400',
  },
  topSection: {
    marginTop: 120,
    alignItems: 'flex-start',
    width: '100%',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'left',
  },
  subtitle: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 40,
    textAlign: 'left',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  countryCodeBox: {
    backgroundColor: '#111111',
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderWidth: 1,
    borderColor: '#7D7D7D',
    borderRadius: 8,
    minWidth: 70,
  },
  countryCodeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingHorizontal: 16,
    height: 50,
    backgroundColor: '#111111',
    borderWidth: 1,
    borderColor: '#7D7D7D',
    borderRadius: 8,
  },
  phoneFormatHint: {
    color: '#888888',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'left',
  },
  bottomSection: {
    flex: 1,
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingBottom: 80,
    width: '100%',
  },
  otpButton: {
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 30,
  },
  gradientButton: {
    paddingVertical: 13,
    alignItems: 'center',
    borderRadius: 8,
    width: '100%',
  },
  sendOtpButton: {
    width: 300,
    alignSelf: 'center',
  },
  otpText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  bottomText: {
    color: '#888888',
    fontSize: 10,
  },
  signupLinkGradient: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupLinkText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 10,
    textDecorationLine: 'underline',
    textAlign: 'center',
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
    backgroundColor: '#2A2A2A',
    color: '#fff',
    fontSize: 22,
    textAlign: 'center',
    borderWidth: 2,
    borderColor: '#464646',
    paddingHorizontal: 0,
    paddingVertical: 0,
    fontFamily: 'Ruda-SemiBold',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  otpModalInputFilled: {
    borderColor: '#1CB5FC',
    borderWidth: 2,
    backgroundColor: '#333333',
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
  warningContainer: {
    backgroundColor: '#FFD700', // Yellow background
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignSelf: 'center',
    width: '100%',
  },
  warningText: {
    color: '#000', // Black text
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.7, // Make button visually disabled
  },
});