const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Event category is required'],
    enum: ['music', 'sports', 'technology', 'art', 'food', 'travel', 'education', 'other']
  },
  image: {
    type: String,
    required: [true, 'Event image is required']
  },
  location: {
    city: {
      type: String,
      required: [true, 'City is required']
    },
    venue: {
      type: String,
      required: [true, 'Venue is required']
    },
    address: {
      type: String,
      required: [true, 'Address is required']
    }
  },
  dateTime: {
    start: {
      type: Date,
      required: [true, 'Start date and time is required']
    },
    end: {
      type: Date,
      required: [true, 'End date and time is required']
    }
  },
  pricing: {
    standard: {
      price: {
        type: Number,
        required: [true, 'Standard price is required'],
        min: [0, 'Price cannot be negative']
      },
      availableSeats: {
        type: Number,
        required: [true, 'Available seats for standard tier is required'],
        min: [0, 'Available seats cannot be negative']
      },
      description: {
        type: String,
        default: 'Standard access to the event'
      }
    },
    premium: {
      price: {
        type: Number,
        required: [true, 'Premium price is required'],
        min: [0, 'Price cannot be negative']
      },
      availableSeats: {
        type: Number,
        required: [true, 'Available seats for premium tier is required'],
        min: [0, 'Available seats cannot be negative']
      },
      description: {
        type: String,
        default: 'Premium access with additional benefits'
      }
    },
    budget: {
      price: {
        type: Number,
        required: [true, 'Budget price is required'],
        min: [0, 'Price cannot be negative']
      },
      availableSeats: {
        type: Number,
        required: [true, 'Available seats for budget tier is required'],
        min: [0, 'Available seats cannot be negative']
      },
      description: {
        type: String,
        default: 'Budget-friendly access to the event'
      }
    }
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Organizer is required']
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'cancelled', 'completed'],
    default: 'draft'
  },
  tags: [{
    type: String,
    trim: true
  }],
  highlights: [{
    type: String,
    maxlength: [100, 'Highlight cannot exceed 100 characters']
  }],
  terms: [{
    type: String,
    maxlength: [200, 'Term cannot exceed 200 characters']
  }],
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
eventSchema.index({ category: 1, status: 1, 'dateTime.start': 1 });
eventSchema.index({ location: 1 });
eventSchema.index({ organizer: 1 });

// Virtual for total available seats
eventSchema.virtual('totalAvailableSeats').get(function() {
  return this.pricing.standard.availableSeats + 
         this.pricing.premium.availableSeats + 
         this.pricing.budget.availableSeats;
});

// Virtual for checking if event is upcoming
eventSchema.virtual('isUpcoming').get(function() {
  return this.dateTime.start > new Date();
});

// Virtual for checking if event is sold out
eventSchema.virtual('isSoldOut').get(function() {
  return this.totalAvailableSeats === 0;
});

// Ensure virtuals are included in JSON output
eventSchema.set('toJSON', { virtuals: true });
eventSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);

