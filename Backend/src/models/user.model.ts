import mongoose, { Document, Schema } from "mongoose";

export interface User extends Document {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: "user" | "admin";
  isEmailVerified: boolean;
  emailVerificationOtp?: string;
  emailVerificationOtpCreatedAt?: Date;
  emailVerificationOtpRequestCount: number;
  emailVerificationOtpRequestWindowStart?: Date;
  emailVerificationOtpExpires?: Date;
  passwordResetOtp?: string;
  passwordResetOtpExpires?: Date;
  passwordResetOtpCreatedAt?: Date;
  status: "active" | "inactive";
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<User>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationOtp: {
      type: String,
      select: false,
    },
    emailVerificationOtpCreatedAt: {
      type: Date,
      select: false,
    },

    emailVerificationOtpRequestCount: {
      type: Number,
      default: 0,
      select: false,
    },

    emailVerificationOtpRequestWindowStart: {
      type: Date,
      select: false,
    },

    emailVerificationOtpExpires: {
      type: Date,
      select: false,
    },
    passwordResetOtp: {
      type: String,
      select: false,
    },

    passwordResetOtpExpires: {
      type: Date,
      select: false,
    },

    passwordResetOtpCreatedAt: {
      type: Date,
      select: false,
    },
  },

  {
    timestamps: true,
  },
);

const User = mongoose.model<User>("User", userSchema);

export default User;
