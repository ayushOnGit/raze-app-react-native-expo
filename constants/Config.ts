// export const OTP_CONFIG = {
//   baseUrl: 'https://YOUR_MICROSERVICE_BASE_URL',
//   sendPath: '/otp/send',
//   verifyPath: '/otp/verify',
//   apiKey: undefined as string | undefined,
//   phoneParamKey: 'phone',
//   otpParamKey: 'otp',
// }; 


export const OTP_CONFIG = {
    baseUrl: 'https://api.cirkle.live/api', // Hosted backend
  
    sendPath: null,            // not used (Firebase sends OTP client-side)
    verifyPath: '/otp/verify_firebase',
    apiKey: undefined,         // not required
    phoneParamKey: 'phone_number', // optional, not needed for Firebase verify
    otpParamKey: 'id_token',   // send Firebase ID token here
  };