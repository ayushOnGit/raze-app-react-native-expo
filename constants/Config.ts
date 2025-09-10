// export const OTP_CONFIG = {
//   baseUrl: 'https://YOUR_MICROSERVICE_BASE_URL',
//   sendPath: '/otp/send',
//   verifyPath: '/otp/verify',
//   apiKey: undefined as string | undefined,
//   phoneParamKey: 'phone',
//   otpParamKey: 'otp',
// }; 


export const OTP_CONFIG = {
    baseUrl: 'http://10.0.2.2:8000/api', // Android emulator
    // iOS/web: 'http://localhost:8000/api'
  
    sendPath: null,            // not used (Firebase sends OTP client-side)
    verifyPath: '/otp/verify_firebase',
    apiKey: undefined,         // not required
    phoneParamKey: 'phone_number', // optional, not needed for Firebase verify
    otpParamKey: 'id_token',   // send Firebase ID token here
  };