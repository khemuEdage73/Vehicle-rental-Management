import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false, // port 587 uses STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendVerificationEmail = async (
  email: string,
  otp: string,
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Verify your Vehicle Rental account",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2>Verify your email</h2>

        <p>
          Thank you for registering with Vehicle Rental.
        </p>

        <p>
          Your email verification code is:
        </p>

        <div style="
          font-size: 32px;
          font-weight: bold;
          letter-spacing: 8px;
          margin: 20px 0;
        ">
          ${otp}
        </div>

        <p>
          This OTP will expire in <strong>10 minutes</strong>.
        </p>

        <p>
          If you did not create this account, you can safely ignore this email.
        </p>
      </div>
    `,
  });
};


interface CompletedRideDetails {
  userName: string;
  userEmail: string;
  userPhone: string;

  bookingId: string;

  vehicleBrand: string;
  vehicleModel: string;
  registrationNumber: string;

  pickupDate: Date;
  expectedReturnDate: Date;
  actualReturnDate: Date;

  pickupOdometer: number;
  returnOdometer: number;

  rentalAmount: number;
  extraKmCharges: number;
  lateCharges: number;
  damageCharges: number;

  totalAmount: number;
}


export const sendRideCompletedEmail = async (
  details: CompletedRideDetails,
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: details.userEmail,
    subject: "Your Vehicle Rental Has Been Completed",
    html: `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 600px;
        margin: auto;
        color: #333;
      ">

        <h2 style="color: #2563eb;">
          Your ride has been successfully completed
        </h2>

        <p>
          Dear <strong>${details.userName}</strong>,
        </p>

        <p>
          Thank you for choosing our vehicle rental service.
          Your vehicle has been successfully returned and your rental
          has now been completed.
        </p>

        <h3>Booking Details</h3>

        <table style="width:100%; border-collapse:collapse;">
          <tr>
            <td><strong>Booking ID</strong></td>
            <td>${details.bookingId}</td>
          </tr>

          <tr>
            <td><strong>Vehicle</strong></td>
            <td>
              ${details.vehicleBrand} ${details.vehicleModel}
            </td>
          </tr>

          <tr>
            <td><strong>Registration Number</strong></td>
            <td>${details.registrationNumber}</td>
          </tr>

          <tr>
            <td><strong>Pickup Date</strong></td>
            <td>${details.pickupDate.toLocaleString()}</td>
          </tr>

          <tr>
            <td><strong>Return Date</strong></td>
            <td>${details.actualReturnDate.toLocaleString()}</td>
          </tr>

          <tr>
            <td><strong>Pickup Odometer</strong></td>
            <td>${details.pickupOdometer} km</td>
          </tr>

          <tr>
            <td><strong>Return Odometer</strong></td>
            <td>${details.returnOdometer} km</td>
          </tr>
        </table>

        <h3>Payment Summary</h3>

        <table style="width:100%; border-collapse:collapse;">
          <tr>
            <td>Rental Amount</td>
            <td>₹${details.rentalAmount}</td>
          </tr>

          <tr>
            <td>Extra KM Charges</td>
            <td>₹${details.extraKmCharges}</td>
          </tr>

          <tr>
            <td>Late Charges</td>
            <td>₹${details.lateCharges}</td>
          </tr>

          <tr>
            <td>Damage Charges</td>
            <td>₹${details.damageCharges}</td>
          </tr>

          <tr>
            <td>
              <strong>Total Amount</strong>
            </td>

            <td>
              <strong>₹${details.totalAmount}</strong>
            </td>
          </tr>
        </table>

        <p style="margin-top: 25px;">
          We appreciate your business and hope to serve you again.
        </p>

        <p>
          Regards,<br />
          <strong>Vehicle Rental Team</strong>
        </p>

      </div>
    `,
  });
};



export const sendRideCompletedAdminEmail = async (
  details: CompletedRideDetails,
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `Ride Completed - Booking ${details.bookingId}`,
    html: `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 650px;
        margin: auto;
        color: #333;
      ">

        <h2>
          Ride Completed Successfully
        </h2>

        <h3>User Details</h3>

        <p>
          <strong>Name:</strong> ${details.userName}<br />
          <strong>Email:</strong> ${details.userEmail}<br />
          <strong>Phone:</strong> ${details.userPhone}
        </p>

        <h3>Booking Details</h3>

        <p>
          <strong>Booking ID:</strong> ${details.bookingId}<br />
          <strong>Vehicle:</strong>
          ${details.vehicleBrand} ${details.vehicleModel}<br />
          <strong>Registration:</strong>
          ${details.registrationNumber}<br />
          <strong>Pickup:</strong>
          ${details.pickupDate.toLocaleString()}<br />
          <strong>Expected Return:</strong>
          ${details.expectedReturnDate.toLocaleString()}<br />
          <strong>Actual Return:</strong>
          ${details.actualReturnDate.toLocaleString()}
        </p>

        <h3>Odometer Details</h3>

        <p>
          <strong>Pickup Odometer:</strong>
          ${details.pickupOdometer} km<br />

          <strong>Return Odometer:</strong>
          ${details.returnOdometer} km
        </p>

        <h3>Payment Details</h3>

        <p>
          <strong>Rental Amount:</strong>
          ₹${details.rentalAmount}<br />

          <strong>Extra KM Charges:</strong>
          ₹${details.extraKmCharges}<br />

          <strong>Late Charges:</strong>
          ₹${details.lateCharges}<br />

          <strong>Damage Charges:</strong>
          ₹${details.damageCharges}<br />

          <strong>Total Amount:</strong>
          ₹${details.totalAmount}
        </p>

        <p>
          Regards,<br />
          <strong>Vehicle Rental System</strong>
        </p>

      </div>
    `,
  });
};




export const sendForgotPasswordEmail = async (
  email: string,
  otp: string,
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Reset your Vehicle Rental password",
    html: `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 500px;
        margin: 40px auto;
        padding: 30px;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        background-color: #ffffff;
      ">

        <h2 style="
          color: #111827;
          margin-bottom: 10px;
        ">
          Reset your password
        </h2>

        <p style="
          color: #4b5563;
          font-size: 15px;
          line-height: 1.6;
        ">
          We received a request to reset the password for your
          Vehicle Rental account.
        </p>

        <p style="
          color: #4b5563;
          font-size: 15px;
        ">
          Use the verification code below to reset your password:
        </p>

        <div style="
          margin: 25px 0;
          padding: 18px;
          background-color: #f3f4f6;
          border-radius: 10px;
          text-align: center;
          font-size: 32px;
          font-weight: bold;
          letter-spacing: 8px;
          color: #111827;
        ">
          ${otp}
        </div>

        <p style="
          color: #4b5563;
          font-size: 14px;
        ">
          This OTP will expire in
          <strong>10 minutes</strong>.
        </p>

        <p style="
          color: #6b7280;
          font-size: 14px;
          line-height: 1.5;
        ">
          If you did not request a password reset, you can safely
          ignore this email. Your password will remain unchanged.
        </p>

        <hr style="
          border: none;
          border-top: 1px solid #e5e7eb;
          margin: 25px 0;
        " />

        <p style="
          color: #9ca3af;
          font-size: 12px;
          text-align: center;
        ">
          Regards,<br />
          Vehicle Rental Management Team
        </p>

      </div>
    `,
  });
};