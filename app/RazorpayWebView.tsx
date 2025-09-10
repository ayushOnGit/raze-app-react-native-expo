import React, { useRef, useState, useEffect } from 'react';
import { View, StyleSheet, Alert, SafeAreaView, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRouter, useLocalSearchParams } from 'expo-router';
import PaymentService from '../services/paymentService';

export default function RazorpayWebView() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [webViewLoading, setWebViewLoading] = useState(true);
  const [timeoutReached, setTimeoutReached] = useState(false);
  
  // Get parameters from navigation
  const amount = params.amount ? parseInt(params.amount as string) : 50000;
  const orderId = params.orderId ? (params.orderId as string) : 'order_' + Date.now();
  const name = params.name ? (params.name as string) : 'Raze Events';
  const email = params.email ? (params.email as string) : 'customer@example.com';
  const contact = params.contact ? (params.contact as string) : '9999999999';
  
  // Razorpay Key ID - Your actual key
  const razorpayKeyId = 'rzp_test_Ggl7uSFRYjqOGY';
  
  // Razorpay Order ID - Use test order ID
  const razorpayOrderId = 'order_test_1234567890';
  
  // Add timeout to prevent infinite loading
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (webViewLoading) {
        console.log('WebView loading timeout reached');
        setTimeoutReached(true);
        setWebViewLoading(false);
        setLoading(false);
      }
    }, 15000); // 15 second timeout
    
    return () => clearTimeout(timeout);
  }, [webViewLoading]);

  const paymentHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          margin: 0;
          padding: 20px;
          background: #1a1a1a;
          color: white;
          font-family: Arial, sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }
        .container {
          background: #2a2a2a;
          padding: 30px;
          border-radius: 12px;
          max-width: 400px;
          width: 100%;
          text-align: center;
        }
        .title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 20px;
          color: #00F0B2;
        }
        .details {
          margin: 20px 0;
          text-align: left;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          margin: 10px 0;
          padding: 8px 0;
          border-bottom: 1px solid #444;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          color: #ccc;
        }
        .detail-value {
          color: white;
          font-weight: bold;
        }
        .payment-button {
          background: #00F0B2;
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin: 10px;
          width: 100%;
        }
        .payment-button:hover {
          background: #00D4AA;
        }
        .payment-button:disabled {
          background: #555;
          cursor: not-allowed;
        }
        .loading {
          color: #00F0B2;
          font-size: 16px;
          margin: 10px 0;
        }
        .error {
          color: #ff6b6b;
          font-size: 14px;
          margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="title">Payment Details</div>
        
        <div class="details">
          <div class="detail-row">
            <span class="detail-label">Event:</span>
            <span class="detail-value">${name}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Amount:</span>
            <span class="detail-value">₹${amount / 100}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">Order ID:</span>
            <span class="detail-value">${razorpayOrderId}</span>
          </div>
        </div>
        
        <button class="payment-button" id="payButton" onclick="openRazorpay()">
          Pay with Razorpay
        </button>
        
        <div id="status" class="loading" style="display: none;"></div>
        <div id="error" class="error" style="display: none;"></div>
      </div>
      
      <script>
        // Comprehensive cookie polyfill for WebView compatibility
        (function() {
          try {
            // Override document.cookie completely
            Object.defineProperty(document, 'cookie', {
              get: function() { 
                return ''; 
              },
              set: function(value) { 
                return true; 
              },
              configurable: true
            });
            
            // Also override on the prototype
            Object.defineProperty(Document.prototype, 'cookie', {
              get: function() { 
                return ''; 
              },
              set: function(value) { 
                return true; 
              },
              configurable: true
            });
            
            console.log('Cookie polyfill applied successfully');
          } catch (e) {
            console.log('Cookie polyfill error:', e);
          }
        })();
        
        let rzp = null;
        let scriptLoaded = false;
        
        function showStatus(message) {
          const statusDiv = document.getElementById('status');
          const errorDiv = document.getElementById('error');
          if (statusDiv) {
            statusDiv.textContent = message;
            statusDiv.style.display = 'block';
          }
          if (errorDiv) {
            errorDiv.style.display = 'none';
          }
        }
        
        function showError(message) {
          const statusDiv = document.getElementById('status');
          const errorDiv = document.getElementById('error');
          if (statusDiv) {
            statusDiv.style.display = 'none';
          }
          if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
          }
        }
        
        function loadRazorpayScript() {
          return new Promise((resolve, reject) => {
            if (window.Razorpay) {
              resolve();
              return;
            }
            
            // Fix cookie access issue for WebView
            try {
              if (!document.cookie) {
                Object.defineProperty(document, 'cookie', {
                  get: function() { return ''; },
                  set: function() { return true; }
                });
              }
            } catch (e) {
              console.log('Cookie polyfill already applied');
            }
            
            // Override document.cookie methods
            const originalCookieDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie') || Object.getOwnPropertyDescriptor(HTMLDocument.prototype, 'cookie');
            if (originalCookieDescriptor) {
              Object.defineProperty(document, 'cookie', {
                get: function() { return ''; },
                set: function() { return true; },
                configurable: true
              });
            }
            
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => {
              console.log('Razorpay script loaded');
              scriptLoaded = true;
              resolve();
            };
            script.onerror = () => {
              console.error('Failed to load Razorpay script');
              reject(new Error('Failed to load Razorpay script'));
            };
            document.head.appendChild(script);
          });
        }
        
        function openRazorpay() {
          const payButton = document.getElementById('payButton');
          if (payButton) {
            payButton.disabled = true;
            payButton.textContent = 'Loading...';
          }
          
          showStatus('Loading payment gateway...');
          
          // Try to load Razorpay with multiple fallback methods
          Promise.race([
            loadRazorpayScript(),
            new Promise((resolve) => {
              // Fallback: Try to load from CDN with different method
              setTimeout(() => {
                if (window.Razorpay) {
                  resolve();
                } else {
                  // Create script with different attributes
                  const script2 = document.createElement('script');
                  script2.src = 'https://checkout.razorpay.com/v1/checkout.js';
                  script2.async = true;
                  script2.defer = true;
                  script2.onload = () => resolve();
                  script2.onerror = () => reject(new Error('Fallback script failed'));
                  document.head.appendChild(script2);
                }
              }, 2000);
            })
          ])
          .then(() => {
            if (payButton) {
              payButton.textContent = 'Opening...';
            }
            showStatus('Initializing payment...');
            
            try {
              const options = {
                key: '${razorpayKeyId}',
                amount: ${amount},
                currency: 'INR',
                name: '${name}',
                description: 'Event Ticket Purchase',
                order_id: '${razorpayOrderId}',
                prefill: {
                  name: '${name}',
                  email: '${email}',
                  contact: '${contact}'
                },
                theme: {
                  color: '#00F0B2',
                  backdrop_color: 'rgba(0, 0, 0, 0.8)'
                },
                modal: {
                  ondismiss: function() {
                    if (payButton) {
                      payButton.disabled = false;
                      payButton.textContent = 'Pay with Razorpay';
                    }
                    showStatus('');
                    window.ReactNativeWebView.postMessage(JSON.stringify({ 
                      type: 'PAYMENT_CANCELLED' 
                    }));
                  }
                },
              handler: function (response) {
                  showStatus('Payment successful! Processing...');
                window.ReactNativeWebView.postMessage(JSON.stringify({
                  type: 'PAYMENT_SUCCESS',
                  paymentId: response.razorpay_payment_id,
                  orderId: response.razorpay_order_id,
                  signature: response.razorpay_signature
                }));
                }
              };
              
              rzp = new Razorpay(options);
              
              rzp.on('payment.failed', function (response) {
                if (payButton) {
                  payButton.disabled = false;
                  payButton.textContent = 'Pay with Razorpay';
                }
                showStatus('');
                showError('Payment failed: ' + (response.error ? response.error.description : 'Unknown error'));
                
                window.ReactNativeWebView.postMessage(JSON.stringify({ 
                  type: 'PAYMENT_FAILED',
                  error: response.error
                }));
              });
              
              rzp.open();
              showStatus('');
              
            } catch (error) {
              console.error('Razorpay initialization error:', error);
              throw error;
            }
          })
          .catch((error) => {
            console.error('Error loading Razorpay:', error);
            if (payButton) {
              payButton.disabled = false;
              payButton.textContent = 'Pay with Razorpay';
            }
            showStatus('');
            showError('Failed to load payment gateway. Please check your internet connection and try again.');
            
            window.ReactNativeWebView.postMessage(JSON.stringify({ 
              type: 'INIT_ERROR',
              message: error.message || 'Payment gateway failed to load'
            }));
          });
        }
        
        // Notify React Native that page is ready
        function notifyReady() {
          window.ReactNativeWebView.postMessage(JSON.stringify({ 
            type: 'PAGE_READY' 
          }));
        }
        
        // Initialize when page loads
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', notifyReady);
          } else {
          notifyReady();
          }
      </script>
    </body>
    </html>
  `;

  const handleWebViewMessage = async (event: { nativeEvent: { data: string } }) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      console.log('WebView message received:', data.type);
      
      switch (data.type) {
        case 'PAGE_READY':
          console.log('WebView page ready');
          setWebViewLoading(false);
          setLoading(false);
          break;
        case 'PAYMENT_SUCCESS':
          setLoading(true);
          try {
            // Use PaymentService to complete payment and generate QR codes
            const paymentService = PaymentService.getInstance();
            
            const paymentData = {
              razorpay_payment_id: data.paymentId,
              razorpay_order_id: data.orderId,
              razorpay_signature: data.signature,
              order_id: orderId || 123 // Use actual order ID from your app state
            };

            const result = await paymentService.completePayment(paymentData);
            
            if (result.success) {
              Alert.alert(
                'Payment Successful! 🎉', 
                'QR codes have been generated for your tickets.', 
                [
                  { 
                    text: 'View QR Codes', 
                    onPress: () => router.push({
                      pathname: '/QRCodeSuccessScreen',
                      params: { 
                        qrCodes: JSON.stringify(result.qr_codes),
                        orderId: result.order_id
                      }
                    })
                  },
                  { 
                    text: 'Order History', 
                    onPress: () => router.push('/OrderHistoryScreen') 
                  },
                  { text: 'OK', onPress: () => router.push('/') }
                ]
              );
            } else {
              Alert.alert('Payment Success, QR Generation Failed', result.error || 'Could not generate QR codes', [
                { text: 'OK', onPress: () => router.push('/PaymentSuccessScreen') }
              ]);
            }
          } catch (error) {
            console.error('Payment completion failed:', error);
            Alert.alert('Payment Success, QR Generation Failed', 'Could not generate QR codes. Please contact support.', [
              { text: 'OK', onPress: () => router.push('/PaymentSuccessScreen') }
            ]);
          } finally {
            setLoading(false);
          }
          break;
          
        case 'PAYMENT_FAILED':
          Alert.alert('Payment Failed', data.error?.description || 'Payment could not be processed', [
            { text: 'Retry', onPress: () => webViewRef.current?.reload() },
            { text: 'Cancel', onPress: () => router.back(), style: 'cancel' },
          ]);
          break;
          
        case 'PAYMENT_CANCELLED':
          Alert.alert('Payment Cancelled', 'You cancelled the payment', [
            { text: 'OK', onPress: () => router.back() },
          ]);
          break;
          
        case 'INIT_ERROR':
          Alert.alert('Init Error', data.message || 'Failed to initialize Razorpay', [
            { text: 'OK', onPress: () => router.back() },
          ]);
          break;
          
        case 'MAX_RETRIES_REACHED':
          Alert.alert('Payment Failed', 'Maximum retry attempts reached. Please try again later.', [
            { text: 'OK', onPress: () => router.back() },
          ]);
          break;
          
        default:
          break;
      }
    } catch (e) {
      console.error('Error parsing webview message:', e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {webViewLoading && !timeoutReached && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00F0B2" />
          <Text style={styles.loadingText}>Loading Payment Gateway...</Text>
          <Text style={styles.loadingSubText}>Please wait while we prepare your payment</Text>
        </View>
      )}
      
      {timeoutReached && (
        <View style={styles.timeoutContainer}>
          <Text style={styles.timeoutTitle}>Payment Gateway Timeout</Text>
          <Text style={styles.timeoutText}>The payment gateway is taking too long to load. This might be due to:</Text>
          <Text style={styles.timeoutList}>• Slow internet connection</Text>
          <Text style={styles.timeoutList}>• Network issues</Text>
          <Text style={styles.timeoutList}>• Razorpay service temporarily unavailable</Text>
          <TouchableOpacity 
            style={styles.retryButton} 
            onPress={() => {
              setTimeoutReached(false);
              setWebViewLoading(true);
              setLoading(true);
            }}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <WebView
        ref={webViewRef}
        source={{ html: paymentHTML }}
        style={[styles.webview, (webViewLoading || timeoutReached) && { opacity: 0 }]}
        onMessage={handleWebViewMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        thirdPartyCookiesEnabled={true}
        sharedCookiesEnabled={true}
        startInLoadingState={false}
        onLoadStart={() => {
          console.log('WebView loading started');
          setWebViewLoading(true);
          setLoading(true);
          setTimeoutReached(false);
        }}
        onLoadEnd={() => {
          console.log('WebView loading ended');
          setWebViewLoading(false);
          setLoading(false);
        }}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error('WebView error:', nativeEvent);
          setWebViewLoading(false);
          setLoading(false);
          Alert.alert('WebView Error', 'Failed to load payment gateway. Please check your internet connection.');
        }}
        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error('WebView HTTP error:', nativeEvent);
          setWebViewLoading(false);
          setLoading(false);
          Alert.alert('Network Error', 'Failed to connect to payment gateway. Please try again.');
        }}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        allowsBackForwardNavigationGestures={false}
        bounces={false}
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36"
        onNavigationStateChange={(navState) => {
          console.log('Navigation state changed:', navState.url);
          if (navState.loading === false) {
            setWebViewLoading(false);
            setLoading(false);
          }
        }}
      />
      
      {loading && !webViewLoading && !timeoutReached && (
        <View style={styles.processingContainer}>
          <ActivityIndicator size="small" color="#00F0B2" />
          <Text style={styles.processingText}>Processing payment...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#1a1a1a' 
  },
  webview: { 
    flex: 1, 
    backgroundColor: '#1a1a1a' 
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
    marginTop: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  loadingSubText: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  timeoutContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: 20,
  },
  timeoutTitle: {
    color: '#ff6b6b',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  timeoutText: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 22,
  },
  timeoutList: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 8,
    textAlign: 'left',
    marginLeft: 20,
  },
  retryButton: {
    backgroundColor: '#00F0B2',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 10,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666',
  },
  backButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  processingContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingText: {
    color: 'white',
    fontSize: 14,
    marginLeft: 8,
  },
}); 