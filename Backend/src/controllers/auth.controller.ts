import { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import Jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendVerificationEmail, sendForgotPasswordEmail } from "../utils/email";

interface JwtPayload {
  userId: string;
}

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      res.status(400).json({
        success: false,
        message: "all fields are required",
      });
      return;
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Hash OTP before storing it
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    // OTP expires after 10 minutes
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      emailVerificationOtp: hashedOtp,
      emailVerificationOtpExpires: otpExpires,
      emailVerificationOtpCreatedAt: new Date(),
      emailVerificationOtpRequestCount: 1,
      emailVerificationOtpRequestWindowStart: new Date(),
    });

    // Send actual OTP to user's email
    await sendVerificationEmail(email, otp);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Registration failed",
    });
  }
};

//login
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    //validate input
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
      return;
    }

    //find user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new Error("Invalid email or password");
    }

    //check whether user account is active or inactive
    if (user.status == "inactive") {
      throw new Error("your account is inactive");
    }

    if (!user.isEmailVerified) {
      throw new Error("Please verify your email before logging in");
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    //compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    //generate jwt tokens
    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          status: user.status,
        },
        accessToken,
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : "Login failed",
    });
  }
};

export const refreshToken = (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token is required",
      });
    }

    //validate refresh token
    const decoded = Jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET as string,
    ) as JwtPayload;

    // Generate new access token
    const accessToken = generateAccessToken(decoded.userId);

    return res.status(200).json({
      success: true,
      message: "Access token refreshed successfully",
      data: {
        accessToken,
      },
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};

//getMe
export const getMe = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          status: user.status,
        },
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get current user",
    });
  }
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

//
export const verifyEmail = async (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const user = await User.findOne({ email }).select(
      "+emailVerificationOtp +emailVerificationOtpExpires",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    // Check OTP expiry
    if (
      !user.emailVerificationOtpExpires ||
      user.emailVerificationOtpExpires < new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired",
      });
    }

    // Hash the OTP entered by the user
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    // Compare OTP
    if (hashedOtp !== user.emailVerificationOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    await User.updateOne(
      { _id: user._id },
      {
        $set: {
          isEmailVerified: true,
        },
        $unset: {
          emailVerificationOtp: 1,
          emailVerificationOtpExpires: 1,
          emailVerificationOtpCreatedAt: 1,
          emailVerificationOtpRequestCount: 1,
          emailVerificationOtpRequestWindowStart: 1,
        },
      },
    );

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error("Email verification error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Email verification failed",
    });
  }
};

//resend OTP
export const resendVerificationOtp = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email }).select(
      "+emailVerificationOtpCreatedAt +emailVerificationOtpRequestCount +emailVerificationOtpRequestWindowStart",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Email is already verified",
      });
    }

    const now = new Date();

    if (
      user.emailVerificationOtpCreatedAt &&
      now.getTime() - user.emailVerificationOtpCreatedAt.getTime() < 60 * 1000
    ) {
      const remainingSeconds = Math.ceil(
        (60 * 1000 -
          (now.getTime() - user.emailVerificationOtpCreatedAt.getTime())) /
          1000,
      );

      return res.status(429).json({
        success: false,
        message: `Please wait ${remainingSeconds} seconds before requesting another OTP`,
      });
    }

    const windowStart = user.emailVerificationOtpRequestWindowStart;

    if (
      !windowStart ||
      now.getTime() - windowStart.getTime() >= 60 * 60 * 1000
    ) {
      user.emailVerificationOtpRequestCount = 0;
      user.emailVerificationOtpRequestWindowStart = now;
    }

    if (user.emailVerificationOtpRequestCount >= 5) {
      return res.status(429).json({
        success: false,
        message: "Too many OTP requests. Please try again later.",
      });
    }

    // Generate new OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Hash OTP
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    // New expiry - 10 minutes
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

    await User.updateOne(
      { _id: user._id },
      {
        $set: {
          emailVerificationOtp: hashedOtp,
          emailVerificationOtpExpires: otpExpires,
        },
      },
    );

    // Send new OTP
    await sendVerificationEmail(email, otp);

    return res.status(200).json({
      success: true,
      message: "Verification OTP sent successfully",
    });
  } catch (error) {
    console.error("Resend OTP error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to resend verification OTP",
    });
  }
};




export const forgotPassword = async (
  req: Request,
  res: Response,
) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email })
      .select(
        "+passwordResetOtp +passwordResetOtpExpires +passwordResetOtpCreatedAt",
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email",
      });
    }

    const now = new Date();

    // Prevent requesting another OTP within 60 seconds
    if (
      user.passwordResetOtpCreatedAt &&
      now.getTime() - user.passwordResetOtpCreatedAt.getTime() <
        60 * 1000
    ) {
      const remainingSeconds = Math.ceil(
        (60 * 1000 -
          (now.getTime() -
            user.passwordResetOtpCreatedAt.getTime())) /
          1000,
      );

      return res.status(429).json({
        success: false,
        message: `Please wait ${remainingSeconds} seconds before requesting another OTP`,
      });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Hash OTP before storing
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    // OTP expires after 10 minutes
    user.passwordResetOtp = hashedOtp;
    user.passwordResetOtpExpires = new Date(
      Date.now() + 10 * 60 * 1000,
    );
    user.passwordResetOtpCreatedAt = now;

    await user.save();

    // Send OTP using our existing email system
    await sendForgotPasswordEmail(email, otp)

    return res.status(200).json({
      success: true,
      message: "Password reset OTP sent to your email",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to send password reset OTP",
    });
  }
};



export const resetPassword = async (
  req: Request,
  res: Response,
) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email, OTP and new password are required",
      });
    }

    // Validate password length
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    // Find user and include hidden reset fields
    const user = await User.findOne({ email }).select(
      "+passwordResetOtp +passwordResetOtpExpires",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Make sure a reset OTP exists
    if (
      !user.passwordResetOtp ||
      !user.passwordResetOtpExpires
    ) {
      return res.status(400).json({
        success: false,
        message: "No password reset OTP found. Please request a new OTP",
      });
    }

    // Check OTP expiry
    if (user.passwordResetOtpExpires < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new OTP",
      });
    }

    // Hash the OTP entered by the user
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    // Compare OTP
    if (hashedOtp !== user.passwordResetOtp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

   

    // Clear reset OTP after successful password reset
    await User.updateOne(
  { _id: user._id },
  {
    $set: {
      password: hashedPassword,
    },
    $unset: {
      passwordResetOtp: 1,
      passwordResetOtpExpires: 1,
      passwordResetOtpCreatedAt: 1,
    },
  },
);

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to reset password",
    });
  }
};