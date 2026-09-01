import mongoose, { Document, Schema } from "mongoose";

export interface ILocation extends Document {
  city: string;
  name: string;
  address?: string;
  isActive: boolean;
}

const locationSchema = new Schema<ILocation>(
  {
    city: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Location = mongoose.model<ILocation>(
  "Location",
  locationSchema
);

export default Location;