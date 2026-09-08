export type VehicleType = "Bike" | "Scooter";

export type FuelType = "Petrol" | "Electric";

export type TransmissionType = "Manual" | "Automatic";

export type VehicleStatus =
  | "Available"
  | "Booked"
  | "Rented"
  | "Maintainance"
  | "Inactive";

export interface VehicleBasicInfo {
  brand: string;
  model: string;
  manufacturingYear: number;
  registrationNumber: string;
  variant: string;
  vehicleType: VehicleType;
}

export interface VehiclePricing {
  dailyKmLimit: number;
  extraKmCharge: number;
  lateReturnChargePerHour: number;
  pricePerDay: number;
}

export interface VehicleSpecifications {
  engineCC: number;
  fuelType: FuelType;
  mileage: number;
  seatingCapacity: number;
  transmission: TransmissionType;
}

export interface Location {
  _id: string;
  city: string;
  name: string;
  address?: string;
  isActive: boolean;
}

export interface Category {
  _id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

export interface VehicleImage {
  url: string;
  publicId: string;
}

export interface Vehicle {
  _id: string;
  basicInfo: VehicleBasicInfo;
  pricing: VehiclePricing;
  specifications: VehicleSpecifications;
  locations: Location[];
  category: Category;
  images: VehicleImage[];
  status: VehicleStatus;
  createdAt: string;
  updatedAt: string;
}