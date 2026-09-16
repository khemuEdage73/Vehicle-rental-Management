# Vehicle Rental Management System

A full-stack vehicle rental management application for managing users, vehicles, availability, bookings, rentals, returns, payments, and transactional email.

## Features

### Authentication
- User registration and login
- Password hashing with bcrypt
- Email verification using 6-digit OTP
- Hashed OTP storage and expiration
- OTP resend rate limiting
- Login restriction until email verification
- JWT access tokens
- HTTP-only refresh-token cookie
- Automatic access-token refresh
- Logout
- Forgot-password OTP and password reset
- User/admin role-based access

### Vehicle Management
- Vehicle CRUD
- Vehicle status/active handling
- Date-based availability checking
- Prevention of overlapping bookings

### Booking Management
- Create bookings
- Admin confirmation
- Booking cancellation
- Rental start and return
- Pickup/return odometer readings
- Pickup/return images
- Extra-kilometer charges
- Late-return charges
- Damage charges
- Discounts
- Final amount calculation
- Customer booking history
- Admin booking list and details

### Payments
- Razorpay order creation
- Razorpay payment verification
- HMAC-SHA256 signature validation
- Payment status tracking
- Booking completion only after successful payment
- Vehicle made available after successful payment

### Email
- Brevo SMTP through Nodemailer
- Registration verification emails
- Forgot-password emails
- Completed-ride notifications for customer/admin

## Technology Stack

**Frontend:** React, TypeScript, React Router, Redux Toolkit, Axios, Tailwind CSS

**Backend:** Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, bcrypt, Nodemailer, Razorpay

**External services:** Brevo SMTP, Razorpay, Cloudinary (for rental images where configured)

## Architecture

```text
Frontend (React + TypeScript)
          |
        Axios
          |
Backend (Express)
          |
     Controllers
          |
       Services
       /      \
 MongoDB   External APIs
           /    |    \
      Razorpay Brevo Cloudinary
```

Backend follows a controller/service/model structure. Controllers handle HTTP requests; services contain business logic; models define MongoDB documents.

## Booking Lifecycle

```text
Pending
   |
   | Admin confirms
   v
Confirmed
   |
   | Rental starts
   v
Active
   |
   | Vehicle returned
   v
Active + return details
   |
   | Payment verified
   v
Completed
```

Cancellation is supported from the pending stage.

Payment statuses are `Pending`, `Paid`, `Failed`, and `Refunded`.

## Payment Flow

1. Vehicle is returned.
2. Final charges are calculated.
3. Customer creates a Razorpay order.
4. Customer completes payment.
5. Backend verifies the Razorpay signature.
6. Payment becomes `Paid`.
7. Booking becomes `Completed`.
8. Vehicle becomes `Available`.
9. Completion/payment emails can be sent.

## Authentication Flow

The access token is used for protected API requests. The refresh token is stored in an HTTP-only cookie.

```text
Login
  |
  +--> Access Token --> Redux --> API requests
  |
  +--> Refresh Token --> HTTP-only cookie
                           |
                         /refresh
                           |
                    New access token
```

## Email Configuration

The application uses Nodemailer as the SMTP client and Brevo as the SMTP provider.

Example:

```env
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_smtp_username
SMTP_PASSWORD=your_smtp_password
EMAIL_FROM="Vehicle Rental <verified-sender>"
```

The sender display name can therefore appear as **Vehicle Rental** instead of a personal name.

## Environment Variables

Create a backend `.env` file:

```env
PORT=3000
NODE_ENV=development

MONGO_URI=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
EMAIL_FROM=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```



## Setup

### Backend

```bash
cd Backend
npm install
npm run dev
```

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

## Suggested Project Structure

```text
Backend/
└── src/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── utils/
    └── server.ts

Frontend/
└── src/
    ├── api/
    ├── components/
    ├── pages/
    ├── redux/
    ├── routes/
    ├── types/
    └── App.tsx
```

## Security

- Passwords are hashed with bcrypt.
- Refresh tokens use HTTP-only cookies.
- OTPs are hashed before database storage.
- OTPs expire.
- OTP resend requests are rate limited.
- Server verifies resource ownership.
- Admin operations are role protected.
- Razorpay signatures are verified on the server.
- Payment completion is determined by backend state.
- Secrets are kept in environment variables.

## Testing Checklist

- Register and verify email
- Reject invalid/expired OTP
- Login/logout
- Refresh access token
- Forgot password/reset password
- Create and cancel booking
- Confirm and start rental
- Return vehicle
- Verify charges
- Create and verify Razorpay payment
- Prevent duplicate payment
- Verify vehicle becomes available after completion
- Verify customer/admin email notifications



