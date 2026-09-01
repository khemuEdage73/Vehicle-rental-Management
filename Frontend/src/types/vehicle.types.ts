export interface VehicleBasicInfo {
  brand: string;
  model: string;
  manufacturingYear: number;
  registrationNumber: string;
  variant: string;
  vehicleType: string;
}

export interface VehiclePricing {
  dailyKmLimit: number;
  extraKmCharge: number;
  lateReturnChargePerHour: number;
  pricePerDay: number;
}

export interface VehicleSpecifications {
  engineCC: number;
  fuelType: string;
  mileage: number;
  seatingCapacity: number;
  transmission: string;
}
export interface Location {
  _id: string;
  city: string;
  name: string;
  address?: string;
  isActive: boolean;
}

export interface Vehicle {
  _id: string;
  basicInfo: VehicleBasicInfo;
  pricing: VehiclePricing;
  specifications: VehicleSpecifications;
  locations: Location[];
  images: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
}