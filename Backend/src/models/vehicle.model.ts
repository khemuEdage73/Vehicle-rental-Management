import mongoose, { Document, Schema } from "mongoose";
import   "./location.model";
import  "./category.model";


export interface Ivehicle extends Document {
  basicInfo: {
    brand: string;
    model: string;
    variant?: string;
    registrationNumber: string;
    vehicleType: "Bike" | "Scooter";
    manufacturingYear: number;
  };
  specifications: {
    engineCC?: number;
    fuelType?: "Petrol" | "Electric";
    transmission?: "Manual" | "Automatic";
    mileage?: number;
    seatingCapacity: number;
  };

  pricing: {
    pricePerDay: number;
    dailyKmLimit: number;
    extraKmCharge: number;
    lateReturnChargePerHour: number;
  };

    locations: mongoose.Types.ObjectId[];
    category: mongoose.Types.ObjectId;

  images: {
    url: string;
    publicId: string;
  }[];

  status: "Available" | "Booked" | "Rented" | "Maintainance" | "Inactive";
}

const vehicleSchema = new Schema<Ivehicle>({
  basicInfo: {
    brand: {
      type: String,
      required: true,
      trim: true,
    },

    model: {
      type: String,
      required: true,
      trim: true,
    },

    variant: {
      type: String,
      trim: true,
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    vehicleType: {
      type: String,
      enum: ["Bike", "Scooter"],
      required: true,
    },

    manufacturingYear: {
      type: Number,
      required: true,
    },
  },

  specifications: {
    engineCC: {
      type: Number,
      min: 0,
    },

    fuelType: {
      type: String,
      enum: ["Petrol", "Electric"],
    },

    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
    },

    mileage: {
      type: Number,
      min: 0,
    },

    seatingCapacity: {
      type: Number,
      default: 2,
      min: 1,
    },
  },

  category: {
    type: Schema.Types.ObjectId,
    ref:"Category",
    required: true
  },
  locations: {
  type: [
    {
      type: Schema.Types.ObjectId,
      ref: "Location",
    },
  ],
  required: true,
  validate: {
    validator: (locations: mongoose.Types.ObjectId[]) =>
      locations.length > 0,
    message: "Vehicle must have at least one location",
  },
},

  pricing: {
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

      lateReturnChargePerHour: {
        type: Number,
        required: true,
        min: 0,
      },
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

    status:{
        type: String,
        enum: ["Available", "Booked", "Rented", "Maintainance", "Inactive"],
        default: "Available"
    }

},{timestamps: true}
);

export const Vehicle = mongoose.model("Vehicle", vehicleSchema);
