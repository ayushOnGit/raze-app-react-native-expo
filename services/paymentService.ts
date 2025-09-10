import { apiService } from './apiService';

export interface PaymentVerificationData {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
  order_id: number;
}

export interface QRCodeData {
  qr_id: string;
  qr_data: string;
  qr_image: string | null;
  order: number;
  ticket: number | null;
  generated_at: string | null;
}

export interface PaymentResult {
  success: boolean;
  message: string;
  order_id: number;
  qr_codes: QRCodeData[];
  error?: string;
}

export class PaymentService {
  private static instance: PaymentService;

  private constructor() {}

  public static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  /**
   * Complete payment flow:
   * 1. Verify payment with external Razorpay API
   * 2. Generate QR codes for the order
   * 3. Return QR codes to display
   */
  async completePayment(paymentData: PaymentVerificationData): Promise<PaymentResult> {
    try {
      console.log('🔄 Starting payment completion flow...');
      
      // Step 1: Verify payment with external Razorpay API
      console.log('📱 Verifying payment with external API...');
      const verificationResult = await apiService.verifyRazorpayPayment(paymentData);
      
      if (!verificationResult.success) {
        throw new Error(verificationResult.error || 'Payment verification failed');
      }
      
      console.log('✅ Payment verified successfully');
      
      // Step 2: Generate QR codes for the order
      console.log('🔐 Generating QR codes for order...');
      const qrResult = await apiService.generateOrderQRCodes(paymentData.order_id);
      
      if (!qrResult.success) {
        throw new Error(qrResult.error || 'QR code generation failed');
      }
      
      console.log('✅ QR codes generated successfully');
      
      // Step 3: Return success with QR codes
      return {
        success: true,
        message: 'Payment completed successfully! QR codes generated.',
        order_id: paymentData.order_id,
        qr_codes: qrResult.qr_codes || []
      };
      
    } catch (error) {
      console.error('❌ Payment completion failed:', error);
      
      return {
        success: false,
        message: 'Payment completion failed',
        order_id: paymentData.order_id,
        qr_codes: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  /**
   * Verify payment only (without QR generation)
   */
  async verifyPayment(paymentData: PaymentVerificationData): Promise<boolean> {
    try {
      const result = await apiService.verifyRazorpayPayment(paymentData);
      return result.success || false;
    } catch (error) {
      console.error('Payment verification failed:', error);
      return false;
    }
  }

  /**
   * Generate QR codes for an existing order
   */
  async generateQRCodes(orderId: number): Promise<QRCodeData[]> {
    try {
      const result = await apiService.generateOrderQRCodes(orderId);
      if (result.success) {
        return result.qr_codes || [];
      }
      throw new Error(result.error || 'QR code generation failed');
    } catch (error) {
      console.error('QR code generation failed:', error);
      throw error;
    }
  }

  /**
   * Get existing QR codes for an order
   */
  async getExistingQRCodes(orderId: number): Promise<QRCodeData[]> {
    try {
      const result = await apiService.getOrderQRCodes(orderId);
      // The my_tickets endpoint returns tickets with QR codes
      // We need to extract QR code data from the response
      if (result.success && result.tickets) {
        return result.tickets.map((ticket: any) => ({
          qr_id: ticket.qr_code_data?.ticket_id?.toString() || '',
          qr_data: JSON.stringify(ticket.qr_code_data),
          qr_image: null, // This endpoint doesn't return images
          order: orderId,
          ticket: ticket.ticket_id,
          generated_at: ticket.qr_generated_at
        }));
      }
      return [];
    } catch (error) {
      console.error('Failed to get existing QR codes:', error);
      return [];
    }
  }

  /**
   * Handle payment success callback
   */
  async handlePaymentSuccess(paymentData: PaymentVerificationData): Promise<PaymentResult> {
    console.log('🎉 Payment success callback received:', paymentData);
    
    // Complete the payment flow
    return await this.completePayment(paymentData);
  }

  /**
   * Handle payment failure
   */
  async handlePaymentFailure(paymentData: PaymentVerificationData, error: string): Promise<PaymentResult> {
    console.error('💥 Payment failed:', error, paymentData);
    
    return {
      success: false,
      message: 'Payment failed',
      order_id: paymentData.order_id,
      qr_codes: [],
      error: error
    };
  }
}

export default PaymentService;
