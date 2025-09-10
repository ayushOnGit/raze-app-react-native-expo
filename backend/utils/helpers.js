// Generate random string
const generateRandomString = (length = 8) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Generate booking code
const generateBookingCode = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `BK${timestamp}${random}`.toUpperCase();
};

// Calculate platform fee
const calculatePlatformFee = (ticketCount) => {
  return ticketCount * 22.5; // ₹22.5 per ticket
};

// Calculate total amount
const calculateTotalAmount = (subtotal, platformFee, discount = 0) => {
  return subtotal + platformFee - discount;
};

// Format currency (Indian Rupees)
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

// Validate phone number (Indian format)
const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

// Validate email
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Check if date is in the future
const isFutureDate = (date) => {
  return new Date(date) > new Date();
};

// Check if date is today
const isToday = (date) => {
  const today = new Date();
  const checkDate = new Date(date);
  return today.toDateString() === checkDate.toDateString();
};

// Get time difference in minutes
const getTimeDifferenceInMinutes = (date1, date2) => {
  const diffTime = Math.abs(new Date(date2) - new Date(date1));
  return Math.ceil(diffTime / (1000 * 60));
};

// Pagination helper
const getPagination = (page, limit) => {
  const skip = (page - 1) * limit;
  return { skip, limit: parseInt(limit) };
};

// Success response helper
const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

// Error response helper
const errorResponse = (res, message = 'Error occurred', statusCode = 500) => {
  return res.status(statusCode).json({
    success: false,
    message
  });
};

// Validation error response helper
const validationErrorResponse = (res, errors) => {
  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    errors
  });
};

module.exports = {
  generateRandomString,
  generateBookingCode,
  calculatePlatformFee,
  calculateTotalAmount,
  formatCurrency,
  validatePhoneNumber,
  validateEmail,
  isFutureDate,
  isToday,
  getTimeDifferenceInMinutes,
  getPagination,
  successResponse,
  errorResponse,
  validationErrorResponse
};

