import mongoose, { Document, Schema } from "mongoose";

interface IPricingSnapshot {
  pricePerDay: number;
  dailyKmLimit: number;
  extraKmCharge: number;
  lateChargePerHour: number;
}

interface IPickup {
  odometer?: number;
  images: {
    url: string;
    publicId?: string;
  }[];
  completedAt?: Date;
}

interface IReturn {
  odometer?: number;
  images: {
    url: string;
    publicId?: string;
  }[];
  completedAt?: Date;
}

interface IUsage {
  totalKm?: number;
  allowedKm?: number;
  extraKm?: number;
}

interface ICharges {
  baseAmount: number;
  extraKmCharge: number;
  lateReturnCharge: number;
  damageCharge: number;
  discount: number;
  totalAmount: number;
}

export interface IBooking extends Document {
  bookingNumber: string;

  user: mongoose.Types.ObjectId;
  vehicle: mongoose.Types.ObjectId;
  pickupLocation: mongoose.Types.ObjectId;

  pickupDate: Date;
  expectedReturnDate: Date;
  actualReturnDate?: Date;

  rentalDays: number;

  pricingSnapshot: IPricingSnapshot;

  pickup: IPickup;

  return: IReturn;

  usage: IUsage;

  charges: ICharges;

  bookingStatus: "Pending" | "Confirmed" | "Active" | "Completed" | "Cancelled";

  paymentStatus: "Pending" | "Paid" | "Failed" | "Refunded";
}

const bookingSchema = new Schema<IBooking>(
  {
    bookingNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    vehicle: {
      type: Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },

    pickupLocation: {
      type: Schema.Types.ObjectId,
      ref: "Location",
      required: true,
    },

    pickupDate: {
      type: Date,
      required: true,
    },

    expectedReturnDate: {
      type: Date,
      required: true,
    },

    actualReturnDate: {
      type: Date,
    },

    rentalDays: {
      type: Number,
      required: true,
      min: 1,
    },

    pricingSnapshot: {
      pricePerDay: {
        type: Number,
        required: true,
        min: 0,
      },

      dailyKmLimit: {
        type: Number,
        required: true,
        min: 0,
      },

      extraKmCharge: {
        type: Number,
        required: true,
        min: 0,
      },

      lateChargePerHour: {
        type: Number,
        required: true,
        min: 0,
      },
    },

    pickup: {
      odometer: {
        type: Number,
        min: 0,
      },

      images: [
        {
          url: {
            type: String,
            required: true,
          },

          publicId: {
            type: String,
          },
        },
      ],

      completedAt: {
        type: Date,
      },
    },

    return: {
      odometer: {
        type: Number,
        min: 0,
      },

      images: [
        {
          url: {
            type: String,
            required: true,
          },

          publicId: {
            type: String,
          },
        },
      ],

      completedAt: {
        type: Date,
      },
    },

    usage: {
      totalKm: {
        type: Number,
        min: 0,
      },

      allowedKm: {
        type: Number,
        min: 0,
      },

      extraKm: {
        type: Number,
        min: 0,
      },
    },

    charges: {
      baseAmount: {
        type: Number,
        required: true,
        min: 0,
      },

      extraKmCharge: {
        type: Number,
        default: 0,
        min: 0,
      },

      lateReturnCharge: {
        type: Number,
        default: 0,
        min: 0,
      },

      damageCharge: {
        type: Number,
        default: 0,
        min: 0,
      },

      discount: {
        type: Number,
        default: 0,
        min: 0,
      },

      totalAmount: {
        type: Number,
        required: true,
        min: 0,
      },
    },

    bookingStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "Active", "Completed", "Cancelled"],
      default: "Pending",
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

const Booking = mongoose.model<IBooking>("Booking", bookingSchema);

export default Booking;
