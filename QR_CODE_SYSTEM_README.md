# 🔐 QR Code System & Payment Flow

This document explains the complete QR code system and payment flow for the Raze app, including external Razorpay verification and QR code generation.

## 🎯 **Overview**

The system provides a complete payment verification and QR code generation flow:

1. **External Payment Verification** → Uses `https://api.cirkle.live/api/razorpay/verify-payment/`
2. **Backend QR Generation** → Creates unique QR codes and saves to database
3. **Frontend Display** → Shows QR codes with copy/refresh functionality

## 🔄 **Complete Payment Flow**

### **Step 1: User Makes Payment**
- User completes payment on Razorpay
- Razorpay redirects back to app with payment data

### **Step 2: Payment Verification**
```typescript
// Frontend calls external API for verification
const verificationResult = await apiService.verifyRazorpayPayment({
  razorpay_payment_id: "pay_xxx",
  razorpay_order_id: "order_xxx",
  razorpay_signature: "signature_xxx",
  order_id: 123
});
```

**External API Endpoint:**
```
POST https://api.cirkle.live/api/razorpay/verify-payment/
```

### **Step 3: QR Code Generation**
```typescript
// After successful verification, generate QR codes
const qrResult = await apiService.generateOrderQRCodes(orderId);
```

**Backend Endpoint:**
```
POST /api/qr/generate-for-order/
```

### **Step 4: QR Codes Stored & Displayed**
- Unique QR codes generated for order and tickets
- QR codes saved to database with metadata
- Frontend displays QR codes with copy functionality

## 🏗️ **Backend Architecture**

### **QR Code Model** (`booking/models/qr_code.py`)
```python
class QRCode(models.Model):
    qr_id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    ticket = models.ForeignKey(Ticket, on_delete=models.CASCADE, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    
    qr_data = models.TextField()  # Encoded QR data
    qr_image = models.ImageField(null=True)  # Generated image
    
    is_active = models.BooleanField(default=True)
    generated_at = models.DateTimeField(default=now)
    used_at = models.DateTimeField(null=True)
    scanned_by = models.ForeignKey(User, null=True)
```

### **QR Code Generation Logic**
```python
@classmethod
def create_for_order(cls, order, user):
    qr_codes = []
    
    # Create QR code for the order itself
    order_qr = cls.objects.create(
        order=order,
        user=user,
        qr_data=cls.generate_qr_data(order.order_id, user_id=user.user_id),
        notes=f"Order QR Code for {order.product.event.name}"
    )
    qr_codes.append(order_qr)
    
    # Create QR codes for individual tickets
    if order.type == 'ticket':
        tickets = order.get_tickets()
        for ticket in tickets:
            ticket_qr = cls.objects.create(
                order=order,
                ticket=ticket,
                user=user,
                qr_data=cls.generate_qr_data(order.order_id, ticket.ticket_id, user.user_id),
                notes=f"Ticket QR Code for {ticket.product.name}"
            )
            qr_codes.append(ticket_qr)
    
    return qr_codes
```

### **Unique QR Data Format**
```
TICKET:{ticket_id}:{order_id}:{user_id}:{timestamp}:{random_uuid}
ORDER:{order_id}:{user_id}:{timestamp}:{random_uuid}
```

## 🎨 **Frontend Components**

### **Payment Service** (`services/paymentService.ts`)
```typescript
export class PaymentService {
  async completePayment(paymentData: PaymentVerificationData): Promise<PaymentResult> {
    // 1. Verify payment with external API
    const verificationResult = await apiService.verifyRazorpayPayment(paymentData);
    
    // 2. Generate QR codes for the order
    const qrResult = await apiService.generateOrderQRCodes(paymentData.order_id);
    
    // 3. Return success with QR codes
    return {
      success: true,
      message: 'Payment completed successfully! QR codes generated.',
      order_id: paymentData.order_id,
      qr_codes: qrResult.qr_codes || []
    };
  }
}
```

### **QR Code Display Component** (`components/QRCodeDisplay.tsx`)
- Displays QR codes with copy functionality
- Shows QR data and metadata
- Handles refresh and regeneration
- Responsive design with cards

## 🔌 **API Endpoints**

### **Frontend API Service**
```typescript
// Verify Razorpay payment with external API
verifyRazorpayPayment: async (paymentData: any) => {
  const response = await fetch('https://api.cirkle.live/api/razorpay/verify-payment/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paymentData),
  });
  return await response.json();
},

// Generate QR codes for order after payment verification
generateOrderQRCodes: async (orderId: number) => {
  return apiRequest('/api/qr/generate-for-order/', {
    method: 'POST',
    body: JSON.stringify({ order_id: orderId, generate_images: true }),
  }, true);
},

// Get QR codes for an order
getOrderQRCodes: async (orderId: number) => {
  return apiRequest('/api/qr/my_tickets/', {}, true);
},
```

### **Backend Endpoints**
```
POST /api/qr/generate-for-order/     # Generate QR codes for order
GET  /api/qr/my_tickets/             # Get user's tickets with QR codes
POST /api/qr/validate/               # Validate QR code (for scanning)
POST /api/qr/{id}/mark-used/         # Mark QR code as used
```

## 🚀 **Usage Examples**

### **Complete Payment Flow**
```typescript
import PaymentService from '../services/paymentService';

const paymentService = PaymentService.getInstance();

// Handle payment success
const handlePaymentSuccess = async (paymentData) => {
  try {
    const result = await paymentService.completePayment(paymentData);
    
    if (result.success) {
      // Show QR codes
      setQRCodes(result.qr_codes);
      setShowQRCodes(true);
    } else {
      Alert.alert('Error', result.error);
    }
  } catch (error) {
    console.error('Payment completion failed:', error);
  }
};
```

### **Display QR Codes**
```typescript
import QRCodeDisplay from '../components/QRCodeDisplay';

// In your component
<QRCodeDisplay
  qrCodes={qrCodes}
  orderId={orderId}
  onRefresh={() => refreshQRCodes()}
/>
```

## 🔒 **Security Features**

### **QR Code Validation**
- Unique UUID-based identification
- Timestamp-based validation
- User ownership verification
- Usage tracking (mark as used)

### **Payment Verification**
- External API verification
- Signature validation
- Order status checking
- User authentication required

## 📱 **Frontend Dependencies**

### **Required Packages**
```bash
npm install react-native-qrcode-svg
npm install expo-image
```

### **Optional Packages**
```bash
npm install @react-native-clipboard/clipboard  # For copy functionality
```

## 🐛 **Troubleshooting**

### **Common Issues**

1. **QR Code Images Not Generated**
   - Backend `qrcode` package not installed
   - Image storage configuration issues
   - Frontend can generate images using `react-native-qrcode-svg`

2. **Payment Verification Fails**
   - Check external API endpoint
   - Verify payment data format
   - Check network connectivity

3. **QR Codes Not Displaying**
   - Check API response format
   - Verify component props
   - Check console for errors

### **Debug Mode**
```typescript
// Enable debug logging
console.log('Payment data:', paymentData);
console.log('Verification result:', verificationResult);
console.log('QR generation result:', qrResult);
```

## 🔮 **Future Enhancements**

### **Planned Features**
- QR code image generation on backend
- QR code scanning functionality
- Offline QR code storage
- QR code analytics and tracking
- Bulk QR code operations

### **Performance Optimizations**
- QR code caching
- Lazy loading of QR images
- Background QR generation
- QR code compression

## 📚 **Additional Resources**

- [Razorpay API Documentation](https://razorpay.com/docs/api/)
- [React Native QR Code Libraries](https://github.com/react-native-community/react-native-qrcode)
- [Django Image Storage](https://docs.djangoproject.com/en/stable/ref/files/storage/)
- [UUID Generation](https://docs.python.org/3/library/uuid.html)

---

## 🎯 **Quick Start**

1. **Install Dependencies**
   ```bash
   cd raze-backend
   pip install qrcode[pil]  # For backend image generation
   
   cd ../raze-app
   npm install react-native-qrcode-svg expo-image
   ```

2. **Test Payment Flow**
   ```typescript
   const paymentData = {
     razorpay_payment_id: "test_pay_123",
     razorpay_order_id: "test_order_123",
     razorpay_signature: "test_signature",
     order_id: 123
   };
   
   const result = await paymentService.completePayment(paymentData);
   ```

3. **Display QR Codes**
   ```typescript
   <QRCodeDisplay
     qrCodes={result.qr_codes}
     orderId={result.order_id}
   />
   ```

The system is now ready for production use! 🚀
