import { Ivehicle, Vehicle } from "../models/vehicle.model";
import Booking from "../models/booking.model";
import mongoose from "mongoose";

import { AppError } from "../utils/AppError";

export const createVehicle = async (
  vehicleData: Partial<Ivehicle>,
): Promise<Ivehicle> => {
  const registrationNumber = vehicleData.basicInfo?.registrationNumber;

  if (!registrationNumber) {
    throw new AppError("Registration number is required", 400);
  }

  const existingVehicle = await Vehicle.findOne({
    "basicInfo.registrationNumber": registrationNumber,
  });

  if (existingVehicle) {
    throw new AppError(
      "Vehicle with this registration number already exists",
      409,
    );
  }

  const vehicle = await Vehicle.create(vehicleData);

  return vehicle;
};

// We use Partial<IVehicle> because we don't necessarily want to force
//  TypeScript to require every property at this layer. Mongoose will perform the schema-level validation.

export const getAllVehicles = async (): Promise<Ivehicle[]> => {
  const vehicles = await Vehicle.find().populate("category").populate("locations").sort({ createdAt: -1 });

  return vehicles;
};

export const getVehicle = async (vehicleId: string): Promise<Ivehicle> => {
  const vehicle = await Vehicle.findById( vehicleId ).populate("locations").populate("category");

  if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

  return vehicle;
};


export const getActiveVehicles = async (): Promise<Ivehicle[]> => {
  const vehicles = await Vehicle.find({
    status: { $ne: "Inactive" },
  })
    .populate("category")
    .populate("locations")
    .sort({ createdAt: -1 });

  return vehicles;
};


export const updateVehicle = async(vehicleId: string,
   vehicleData:Partial<Ivehicle>): Promise<Ivehicle>=>{
   const vehicle = await Vehicle.findById(vehicleId);

   if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

    if (vehicleData.basicInfo) {
    vehicle.basicInfo = {
      ...vehicle.basicInfo,
      ...vehicleData.basicInfo,
    };
  }

  if (vehicleData.specifications) {
    vehicle.specifications = {
      ...vehicle.specifications,
      ...vehicleData.specifications,
    };
  }

  if (vehicleData.pricing) {
    vehicle.pricing = {
      ...vehicle.pricing,
      ...vehicleData.pricing,
    };
  }

  if (vehicleData.locations) {
  vehicle.locations = vehicleData.locations;
}

  

  if (vehicleData.images !== undefined) {
    vehicle.images = vehicleData.images;
  }

  if (vehicleData.status !== undefined) {
    vehicle.status = vehicleData.status;
  }

  await vehicle.save();

  return vehicle
};



export const deactivateVehicle = async (
  vehicleId: string,
): Promise<Ivehicle> => {
  const vehicle = await Vehicle.findById(vehicleId);

  if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

  vehicle.status = "Inactive";

  await vehicle.save();

  return vehicle;
};

export const checkVehicleAvailability = async (
  vehicleId: string,
  pickupDate: Date,
  returnDate: Date
): Promise<boolean> => {
  if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
    throw new AppError("Invalid vehicle ID", 400);
  }

  if (
    isNaN(pickupDate.getTime()) ||
    isNaN(returnDate.getTime())
  ) {
    throw new AppError("Invalid booking dates", 400);
  }

  if (returnDate <= pickupDate) {
    throw new AppError(
      "Return date must be after pickup date",
      400
    );
  }

  const vehicle = await Vehicle.findById(vehicleId);

  if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

  if (
    vehicle.status === "Rented" ||
    vehicle.status === "Maintainance" ||
    vehicle.status === "Inactive"
  ) {
    return false;
  }

  const existingBooking = await Booking.findOne({
    vehicle: vehicleId,

    bookingStatus: {
      $in: ["Pending", "Confirmed", "Active"],
    },

    pickupDate: {
      $lt: returnDate,
    },

    expectedReturnDate: {
      $gt: pickupDate,
    },
  });

  return !existingBooking;
};


export const searchAvailableVehicles = async (
  locationId: string,
  pickupDate: Date,
  expectedReturnDate: Date,
): Promise<Ivehicle[]> => {
  const conflictingBookings = await Booking.find({
    pickupLocation: locationId,
    bookingStatus: {
      $in: ["Pending", "Confirmed", "Active"],
    },
    pickupDate: {
      $lt: expectedReturnDate,
    },
    expectedReturnDate: {
      $gt: pickupDate,
    },
  }).select("vehicle");

  const bookedVehicleIds = conflictingBookings.map(
    (booking) => booking.vehicle,
  );

  const vehicles = await Vehicle.find({
    "basicInfo.vehicleType": "Bike",
    status: "Available",
    locations: locationId,
    _id: {
      $nin: bookedVehicleIds,
    },
  })
    .populate("category")
    .populate("locations")
    .sort({ createdAt: -1 });

  return vehicles;
};




