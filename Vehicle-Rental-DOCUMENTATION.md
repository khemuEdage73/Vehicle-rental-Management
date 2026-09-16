# Vehicle Rental Management System — Technical Documentation

## 1. Overview

The Vehicle Rental Management System manages the complete rental lifecycle from user registration through booking, vehicle pickup, return, final payment, and completion.

The system has two primary roles:

- `user` — customer/renter
- `admin` — manages vehicles and bookings

## 2. Backend Architecture

The backend uses a layered structure:

```text
HTTP Request
     |
     v
Controller
     |
     v
Service
     |
     +----> Mongoose Model ----> MongoDB
     |
     +----> Razorpay
     |
     +----> SMTP / Brevo
     |
     +----> Cloudinary
```

### Controllers

Controllers validate request-level data, authenticate the request, call services, and return a consistent response.

Booking controllers include:

```text
createBookingController
getBookingsController
getBookingByIdController
cancelBookingController
confirmBookingController
startBookingController
returnBookingController
checkAvailabilityController
getAllBookingsController
getAdminBookingByIdController
```

### Services

Services contain business rules and database operations.

Important services include:

```text
booking.service.ts
payment.service.ts
auth.service.ts
```

## 3. User Model

Main fields:

```text
name
email
password
phone
role
isEmailVerified
emailVerificationOtp
emailVerificationOtpExpires
status
createdAt
updatedAt
```

`password` and OTP fields are hidden from normal Mongoose queries using `select: false`.

## 4. Email Verification

Registration workflow:

```text
Register
  |
  v
Validate fields
  |
  v
Hash password
  |
  v
Generate 6-digit OTP
  |
  v
SHA-256 hash OTP
  |
  v
Store hash + expiry
  |
  v
Send plain OTP by email
  |
  v
User verifies OTP
```

The OTP is valid for 10 minutes and resend requests have a cooldown.

## 5. Login

Login checks:

1. Email and password are present.
2. User exists.
3. Account is active.
4. Email is verified.
5. Password matches bcrypt hash.

After successful authentication:

```text
Access Token -> frontend state
Refresh Token -> HTTP-only cookie
```

## 6. Refresh Token

The refresh endpoint reads:

```ts
req.cookies.refreshToken
```

It verifies the token with the refresh secret and creates a new access token.

The frontend Axios layer can retry the original request after receiving a refreshed access token. A `_retry` flag prevents an infinite refresh loop.

## 7. Forgot Password

The forgot-password flow is separate from registration verification.

```text
Enter email
    |
    v
Generate OTP
    |
    v
Hash + store OTP
    |
    v
Send reset-password email
    |
    v
Submit OTP + new password
    |
    v
Validate OTP and expiry
    |
    v
Hash new password
    |
    v
Update user password
```

The email template should use a dedicated `sendForgotPasswordEmail()` function.

## 8. Booking Model

A booking contains:

```text
bookingNumber
user
vehicle
pickupLocation
pickupDate
expectedReturnDate
actualReturnDate
rentalDays
pricingSnapshot
pickup
return
usage
charges
bookingStatus
paymentStatus
```

### Pricing Snapshot

```text
pricePerDay
dailyKmLimit
extraKmCharge
lateChargePerHour
```

The snapshot preserves the price/rules used when the booking was created.

### Pickup

```text
odometer
images[]
completedAt
```

### Return

```text
odometer
images[]
completedAt
```

### Usage

```text
totalKm
allowedKm
extraKm
```

### Charges

```text
baseAmount
extraKmCharge
lateReturnCharge
damageCharge
discount
totalAmount
```

Formula:

```text
baseAmount
+ extraKmCharge
+ lateReturnCharge
+ damageCharge
- discount
= totalAmount
```

## 9. Booking State Machine

```text
Pending
  |
  | Admin confirms
  v
Confirmed
  |
  | Start rental
  v
Active
  |
  | Return vehicle
  v
Active + return information
  |
  | Successful payment
  v
Completed
```

Cancellation:

```text
Pending -> Cancelled
```

## 10. Availability

A vehicle's real rental availability is determined from:

- vehicle status
- requested pickup date
- requested return date
- existing booking date ranges

Overlapping rental periods are rejected.

## 11. Rental Start

Starting a rental requires an odometer reading and can include images.

The return/start information is stored in the booking's `pickup` object.

## 12. Vehicle Return

Returning a vehicle requires the return odometer.

Optional data:

```text
images[]
damageCharge
```

The system records the actual return information and calculates usage/charges.

Possible additional charges:

- Extra kilometers
- Late return
- Damage

## 13. Payment Model

Main fields:

```text
booking
user
amount
currency
paymentMethod
orderId
paymentId
signature
status
paidAt
createdAt
updatedAt
```

Payment status:

```text
Created
Paid
Failed
```

## 14. Razorpay Integration

### Create Order

The payment service:

1. Validates booking ID.
2. Finds booking.
3. Verifies booking ownership.
4. Checks that vehicle return information exists.
5. Prevents payment of an already-paid booking.
6. Creates a Razorpay order.
7. Stores the Payment record.

Razorpay expects the amount in paise:

```text
INR amount × 100
```

### Verify Payment

The backend receives:

```text
bookingId
razorpayPaymentId
razorpayOrderId
razorpaySignature
```

The signature is generated using HMAC-SHA256:

```ts
crypto
  .createHmac(
    "sha256",
    process.env.RAZORPAY_KEY_SECRET as string,
  )
  .update(`${razorpayOrderId}|${razorpayPaymentId}`)
  .digest("hex");
```

The generated signature must match the Razorpay signature.

## 15. Completion Transaction

After successful verification:

```text
Payment.status = Paid
Booking.paymentStatus = Paid
Booking.bookingStatus = Completed
Vehicle.status = Available
```

The application can then send completion emails.

## 16. Completed-Ride Emails

The completed-ride feature should send meaningful notifications after payment has been successfully verified.

### Customer Email

Should contain:

- User name
- Booking number
- Vehicle details
- Rental dates
- Actual return date
- Usage
- Final charges
- Paid amount
- Payment status
- Completion message
- Regards / Vehicle Rental Management Team

### Admin Email

Should contain:

- User details
- User email and phone
- Booking number
- Vehicle
- Pickup/return information
- Rental period
- Usage
- Charge breakdown
- Final amount
- Payment details

The database remains the source of truth; email delivery should not determine whether a booking is completed.

## 17. Email Infrastructure

Nodemailer is the SMTP client used by the application.

Brevo is the configured SMTP provider.

Example:

```ts
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});
```

The sender can use a display name:

```env
EMAIL_FROM="Vehicle Rental <verified-sender>"
```

Recommended email functions:

```text
sendVerificationEmail()
sendForgotPasswordEmail()
sendPaymentConfirmationEmail()
sendCompletedRideCustomerEmail()
sendCompletedRideAdminEmail()
```

## 18. API Response Convention

Successful response:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Error message"
}
```

## 19. Booking Endpoints

The booking feature includes protected operations for:

```text
/:id/cancel
/:id/confirm
/:id/start
/:id/return
```

Start requires:

```text
odometer
images (optional)
```

Return requires:

```text
odometer
images (optional)
damageCharge (optional)
```

The exact HTTP methods and route prefixes are defined by the project's route files.

## 20. Security Practices

Implemented practices include:

- bcrypt password hashing
- HTTP-only refresh-token cookies
- environment-based secrets
- hashed OTP storage
- OTP expiration
- resend cooldown
- authenticated ownership checks
- admin role protection
- server-side payment verification
- server-side charge calculation
- booking overlap prevention

## 21. Environment Variables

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

## 22. Development Setup

Backend:

```bash
cd Backend
npm install
npm run dev
```

Frontend:

```bash
cd Frontend
npm install
npm run dev
```

For production:

```bash
npm run build
npm start
```

Use the actual scripts defined in each package.json if they differ.

## 23. Git Rules

Do not commit:

```text
.env
node_modules/
dist/
build/
coverage/
logs
```

Use `.env.example` for documenting required variables without exposing credentials.

## 24. End-to-End Business Flow

```text
REGISTER
   |
   v
EMAIL OTP
   |
   v
VERIFY EMAIL
   |
   v
LOGIN
   |
   v
BROWSE VEHICLES
   |
   v
CHECK AVAILABILITY
   |
   v
CREATE BOOKING
   |
   v
ADMIN CONFIRMS
   |
   v
START RENTAL
   |
   v
RETURN VEHICLE
   |
   v
CALCULATE FINAL CHARGES
   |
   v
RAZORPAY PAYMENT
   |
   v
VERIFY SIGNATURE
   |
   +-------> CUSTOMER EMAIL
   |
   +-------> ADMIN EMAIL
   |
   v
BOOKING COMPLETED
   |
   v
VEHICLE AVAILABLE
```

## 25. Completed Feature Set

Current major completed functionality includes:

- Vehicle CRUD and status handling
- Date availability and overlap prevention
- Booking creation and lifecycle
- Admin booking management
- Rental start/return
- Odometer and image tracking
- Extra-km, late-return and damage charges
- Razorpay and UPI testing
- Payment signature verification
- Email verification OTP
- OTP expiry and resend rate limiting
- Login restriction until verification
- Forgot-password flow
- My Bookings/history
- Brevo SMTP email delivery


