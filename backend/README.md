# 🎫 Ticket Booking Backend API

A robust Node.js backend API for the ticket booking application with MongoDB database integration.

## 🚀 Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Phone number verification with OTP
  - Role-based access control (User, Organizer, Admin)

- **Event Management**
  - Create, read, update, delete events
  - Three-tier pricing (Standard, Premium, Budget)
  - Seat availability tracking
  - Event status management

- **Ticket Booking System**
  - Multi-tier ticket selection
  - Real-time seat availability
  - Booking confirmation and management
  - QR code generation

- **Payment Integration**
  - Razorpay payment gateway support
  - Payment status tracking
  - Refund handling

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Mongoose schema validation
- **CORS**: Cross-origin resource sharing enabled

## 📁 Project Structure

```
backend/
├── models/          # MongoDB schemas
│   ├── User.js     # User model
│   ├── Event.js    # Event model
│   └── Booking.js  # Booking model
├── routes/          # API route handlers
│   ├── auth.js     # Authentication routes
│   ├── events.js   # Event management routes
│   ├── bookings.js # Booking routes
│   └── users.js    # User management routes
├── middleware/      # Custom middleware
│   └── auth.js     # Authentication middleware
├── utils/           # Utility functions
├── server.js        # Main server file
├── config.env       # Environment configuration
└── package.json     # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `config.env` to `.env`
   - Update the configuration values:
     ```env
     MONGODB_URI=mongodb://localhost:27017/ticket-booking-app
     JWT_SECRET=your-super-secret-jwt-key
     PORT=5000
     ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas cloud service
   ```

5. **Run the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /send-otp` - Send OTP for phone verification
- `POST /verify-otp` - Verify phone number with OTP
- `POST /login` - User login
- `GET /me` - Get current user profile
- `PUT /interests` - Update user interests

### Events (`/api/events`)
- `GET /` - Get all published events
- `GET /:id` - Get single event details
- `POST /` - Create new event (Organizer/Admin)
- `PUT /:id` - Update event (Organizer/Admin)
- `DELETE /:id` - Delete event (Organizer/Admin)
- `PUT /:id/status` - Update event status
- `GET /organizer/me` - Get organizer's events

### Bookings (`/api/bookings`)
- `POST /` - Create new booking
- `GET /` - Get user's bookings
- `GET /:id` - Get single booking details
- `PUT /:id/cancel` - Cancel booking
- `PUT /:id/payment` - Update payment status
- `GET /code/:code` - Get booking by code

### Users (`/api/users`)
- `GET /` - Get all users (Admin only)
- `GET /:id` - Get user by ID (Admin only)
- `PUT /profile` - Update user profile
- `PUT /change-password` - Change password
- `PUT /:id/role` - Update user role (Admin only)
- `DELETE /:id` - Delete user (Admin only)
- `GET /stats/overview` - Get user statistics (Admin only)

## 🔐 Authentication

### JWT Token Format
```
Authorization: Bearer <jwt_token>
```

### Protected Routes
Most routes require authentication. Include the JWT token in the request header:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:5000/api/auth/me
```

## 📊 Database Models

### User Model
- Basic info (name, email, phone)
- Password (hashed with bcrypt)
- Phone verification status
- Role-based permissions
- User interests

### Event Model
- Event details (title, description, category)
- Location and date/time
- Three-tier pricing structure
- Seat availability tracking
- Organizer reference

### Booking Model
- User and event references
- Ticket quantities by tier
- Pricing calculations
- Payment status tracking
- Booking codes and QR codes

## 💰 Pricing Structure

Each event supports three pricing tiers:
- **Standard**: Base access to the event
- **Premium**: Enhanced access with additional benefits
- **Budget**: Affordable access option

Platform fee: ₹22.5 per ticket

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- CORS protection
- Rate limiting (can be added)

## 🧪 Development

### Running in Development Mode
```bash
npm run dev
```
This starts the server with nodemon for auto-restart on file changes.

### Environment Variables
Create a `.env` file based on `config.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ticket-booking-app
JWT_SECRET=your-development-secret-key
JWT_EXPIRE=7d
```

## 🚀 Deployment

### Production Considerations
1. Set `NODE_ENV=production`
2. Use strong JWT secrets
3. Enable HTTPS
4. Set up MongoDB Atlas or production MongoDB
5. Configure proper CORS origins
6. Add rate limiting
7. Set up logging and monitoring

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ticket-booking-app
JWT_SECRET=your-production-secret-key
JWT_EXPIRE=7d
```

## 📝 API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🔧 Customization

### Adding New Routes
1. Create route file in `routes/` directory
2. Define route handlers
3. Import and use in `server.js`

### Adding New Models
1. Create model file in `models/` directory
2. Define Mongoose schema
3. Export the model

### Adding Middleware
1. Create middleware file in `middleware/` directory
2. Export middleware functions
3. Use in routes or globally in `server.js`

## 📞 Support

For questions or issues:
1. Check the API documentation
2. Review error logs
3. Verify environment configuration
4. Check MongoDB connection

## 📄 License

This project is licensed under the ISC License.

