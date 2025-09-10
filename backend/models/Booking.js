const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: [true, 'Event is required']
  },
  tickets: {
    standard: {
      quantity: {
        type: Number,
        default: 0,
        min: [0, 'Quantity cannot be negative']
      },
      price: {
        type: Number,
        required: [true, 'Standard price is required']
      },
      total: {
        type: Number,
        default: 0
      }
    },
    premium: {
      quantity: {
        type: Number,
        default: 0,
        min: [0, 'Quantity cannot be negative']
      },
      price: {
        type: Number,
        required: [true, 'Premium price is required']
      },
      total: {
        type: Number,
        default: 0
      }
    },
    budget: {
      quantity: {
        type: Number,
        default: 0,
        min: [0, 'Quantity cannot be negative']
      },
      price: {
        type: Number,
        required: [true, 'Budget price is required']
      },
      total: {
        type: Number,
        default: 0
      }
    }
  },
  subtotal: {
    type: Number,
    required: [true, 'Subtotal is required'],
    min: [0, 'Subtotal cannot be negative']
  },
  platformFee: {
    type: Number,
    required: [true, 'Platform fee is required'],
    min: [0, 'Platform fee cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative']
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: [0, 'Total amount cannot be negative']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['razorpay', 'card', 'upi', 'netbanking'],
    required: [true, 'Payment method is required']
  },
  paymentId: {
    type: String,
    unique: true,
    sparse: true
  },
  bookingCode: {
    type: String,
    unique: true,
    required: [true, 'Booking code is required']
  },
  qrCode: {
    type: String,
    default: ''
  },
  cancellationReason: {
    type: String,
    maxlength: [200, 'Cancellation reason cannot exceed 200 characters']
  },
  refundAmount: {
    type: Number,
    default: 0,
    min: [0, 'Refund amount cannot be negative']
  },
  bookedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    required: [true, 'Expiry date is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for better query performance
bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ event: 1, status: 1 });
bookingSchema.index({ bookingCode: 1 });
bookingSchema.index({ paymentId: 1 });
bookingSchema.index({ expiresAt: 1 });

// Virtual for total tickets
bookingSchema.virtual('totalTickets').get(function() {
  return this.tickets.standard.quantity + 
         this.tickets.premium.quantity + 
         this.tickets.budget.quantity;
});

// Virtual for checking if booking is expired
bookingSchema.virtual('isExpired').get(function() {
  return new Date() > this.expiresAt;
});

// Virtual for checking if booking can be cancelled
bookingSchema.virtual('canBeCancelled').get(function() {
  return this.status === 'confirmed' && !this.isExpired;
});

// Pre-save middleware to calculate totals
bookingSchema.pre('save', function(next) {
  // Calculate subtotal
  this.subtotal = (this.tickets.standard.quantity * this.tickets.standard.price) +
                  (this.tickets.premium.quantity * this.tickets.premium.price) +
                  (this.tickets.budget.quantity * this.tickets.budget.price);
  
  // Calculate total amount
  this.totalAmount = this.subtotal + this.platformFee - this.discount;
  
  // Set expiry to 15 minutes from now for pending bookings
  if (this.status === 'pending' && !this.expiresAt) {
    this.expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
  }
  
  next();
});

// Generate unique booking code
bookingSchema.methods.generateBookingCode = function() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  this.bookingCode = `BK${timestamp}${random}`.toUpperCase();
  return this.bookingCode;
};

// Ensure virtuals are included in JSON output
bookingSchema.set('toJSON', { virtuals: true });
bookingSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Booking', bookingSchema);

