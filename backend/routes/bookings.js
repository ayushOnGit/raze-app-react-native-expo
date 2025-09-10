const express = require('express');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const { protect, checkOwnership } = require('../middleware/auth');

const router = express.Router();

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { 
      eventId, 
      tickets, 
      paymentMethod 
    } = req.body;

    // Validate required fields
    if (!eventId || !tickets || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Event ID, tickets, and payment method are required'
      });
    }

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if event is published
    if (event.status !== 'published') {
      return res.status(400).json({
        success: false,
        message: 'Event is not available for booking'
      });
    }

    // Check seat availability
    const totalStandard = tickets.standard?.quantity || 0;
    const totalPremium = tickets.premium?.quantity || 0;
    const totalBudget = tickets.budget?.quantity || 0;

    if (totalStandard > event.pricing.standard.availableSeats) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.pricing.standard.availableSeats} standard seats available`
      });
    }

    if (totalPremium > event.pricing.premium.availableSeats) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.pricing.premium.availableSeats} premium seats available`
      });
    }

    if (totalBudget > event.pricing.budget.availableSeats) {
      return res.status(400).json({
        success: false,
        message: `Only ${event.pricing.budget.availableSeats} budget seats available`
      });
    }

    // Calculate totals
    const standardTotal = totalStandard * event.pricing.standard.price;
    const premiumTotal = totalPremium * event.pricing.premium.price;
    const budgetTotal = totalBudget * event.pricing.budget.price;
    const subtotal = standardTotal + premiumTotal + budgetTotal;

    // Calculate platform fee (₹22.5 per ticket)
    const totalTickets = totalStandard + totalPremium + totalBudget;
    const platformFee = totalTickets * 22.5;

    // Create booking
    const booking = new Booking({
      user: req.user._id,
      event: eventId,
      tickets: {
        standard: {
          quantity: totalStandard,
          price: event.pricing.standard.price,
          total: standardTotal
        },
        premium: {
          quantity: totalPremium,
          price: event.pricing.premium.price,
          total: premiumTotal
        },
        budget: {
          quantity: totalBudget,
          price: event.pricing.budget.price,
          total: budgetTotal
        }
      },
      subtotal,
      platformFee,
      totalAmount: subtotal + platformFee,
      paymentMethod,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
    });

    // Generate booking code
    booking.generateBookingCode();

    await booking.save();

    // Update event seat availability
    await Event.findByIdAndUpdate(eventId, {
      $inc: {
        'pricing.standard.availableSeats': -totalStandard,
        'pricing.premium.availableSeats': -totalPremium,
        'pricing.budget.availableSeats': -totalBudget
      }
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        booking: {
          id: booking._id,
          bookingCode: booking.bookingCode,
          totalAmount: booking.totalAmount,
          expiresAt: booking.expiresAt,
          status: booking.status
        }
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating booking'
    });
  }
});

// @desc    Get user's bookings
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const query = { user: req.user._id };
    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const bookings = await Booking.find(query)
      .populate('event', 'title image location dateTime')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalBookings: total,
          hasNextPage: page * limit < total,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while getting bookings'
    });
  }
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
router.get('/:id', protect, checkOwnership(Booking), async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('event', 'title image location dateTime pricing')
      .populate('user', 'name email phone');

    res.json({
      success: true,
      data: { booking }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while getting booking'
    });
  }
});

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, checkOwnership(Booking), async (req, res) => {
  try {
    const { reason } = req.body;
    const booking = req.resource;

    // Check if booking can be cancelled
    if (!booking.canBeCancelled) {
      return res.status(400).json({
        success: false,
        message: 'Booking cannot be cancelled'
      });
    }

    // Update booking status
    booking.status = 'cancelled';
    booking.cancellationReason = reason;
    await booking.save();

    // Refund seats to event
    await Event.findByIdAndUpdate(booking.event, {
      $inc: {
        'pricing.standard.availableSeats': booking.tickets.standard.quantity,
        'pricing.premium.availableSeats': booking.tickets.premium.quantity,
        'pricing.budget.availableSeats': booking.tickets.budget.quantity
      }
    });

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling booking'
    });
  }
});

// @desc    Update payment status
// @route   PUT /api/bookings/:id/payment
// @access  Private
router.put('/:id/payment', protect, checkOwnership(Booking), async (req, res) => {
  try {
    const { paymentId, paymentStatus } = req.body;
    const booking = req.resource;

    if (!paymentId || !paymentStatus) {
      return res.status(400).json({
        success: false,
        message: 'Payment ID and status are required'
      });
    }

    // Update payment details
    booking.paymentId = paymentId;
    booking.paymentStatus = paymentStatus;

    // If payment is completed, confirm booking
    if (paymentStatus === 'completed') {
      booking.status = 'confirmed';
    }

    await booking.save();

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating payment status'
    });
  }
});

// @desc    Get booking by code
// @route   GET /api/bookings/code/:code
// @access  Public
router.get('/code/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const booking = await Booking.findOne({ bookingCode: code })
      .populate('event', 'title image location dateTime')
      .populate('user', 'name email phone');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: { booking }
    });
  } catch (error) {
    console.error('Get booking by code error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while getting booking'
    });
  }
});

module.exports = router;

