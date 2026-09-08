import Location, { ILocation } from "../models/location.model";
import { AppError } from "../utils/AppError";

export const createLocation = async (
  locationData: Partial<ILocation>,
): Promise<ILocation> => {
  if (!locationData.city) {
    throw new AppError("City is required", 400);
  }

  if (!locationData.name) {
    throw new AppError("Location name is required", 400);
  }

  const existingLocation = await Location.findOne({
    city: locationData.city,
    name: locationData.name,
  });

  if (existingLocation) {
    throw new AppError("Location already exists", 409);
  }

  const location = await Location.create(locationData);

  return location;
};

export const getAllLocations = async (): Promise<ILocation[]> => {
  const locations = await Location.find().sort({ createdAt: -1 });

  return locations;
};