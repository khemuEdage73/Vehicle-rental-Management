import User from "../models/user.model";
import Location from "../models/location.model";
import { Vehicle } from "../models/vehicle.model";

export const getDashboardStats = async () => {
  const [totalCustomers, totalLocations, totalAvailableBikes] =
    await Promise.all([
      User.countDocuments({
        role: "user",
        status: "active",
      }),

      Location.countDocuments({
        isActive: true,
      }),

      Vehicle.countDocuments({
        "basicInfo.vehicleType": "Bike",
        status: "Available",
      }),
    ]);

  return {
    totalCustomers,
    totalLocations,
    totalAvailableBikes,
  };
};