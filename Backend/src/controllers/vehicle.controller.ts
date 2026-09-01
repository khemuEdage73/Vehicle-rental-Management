import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import {
  createVehicle,
  getAllVehicles,
  getVehicle,
  updateVehicle,
  checkVehicleAvailability
} from "../services/vehicle.service";

export const createVehicleController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const vehicle = await createVehicle(req.body);

    return res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllVehiclesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const vehicles = await getAllVehicles();

    return res.status(200).json({
      success: true,
      message: "Vehicles fetched successfully",
      data: vehicles,
    });
  } catch (error) {
    next(error);
  }
};

export const getVehicleByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
      const vehicleId = req.params.id
      if (typeof vehicleId !== "string") {
          throw new AppError("Vehicle ID is required", 400);
        }
        const vehicle = await getVehicle(vehicleId);

        console.log("Vehicle in controller", vehicle);

    return res.status(200).json({
      success: true,
      message: "Vehicle fetched successfully",
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

//update

export const updateVehicleController = async(
  req:Request,
  res: Response,
  next: NextFunction
)=>{
       try {
        const vehicleId = req.params.id;
      

        if (typeof vehicleId !== "string") {
          throw new AppError("Vehicle ID is required", 400);
        }

        const updatedVehicle = await updateVehicle(vehicleId, req.body)

        return res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    });
       } catch (error) {
        next(error);
       }
}


export const checkVehicleAvailabilityController = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid vehicle ID",
      });
    }

    const { pickupDate, returnDate } = req.query;

    if (
      typeof pickupDate !== "string" ||
      typeof returnDate !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Pickup date and return date are required",
      });
    }

    const available = await checkVehicleAvailability(
      id,
      new Date(pickupDate),
      new Date(returnDate)
    );

    return res.status(200).json({
      success: true,
      data: {
        available,
      },
    });
  } catch (error) {
    console.error(
      "Check vehicle availability error:",
      error
    );

    const statusCode =
      error instanceof AppError
        ? error.statusCode
        : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to check vehicle availability",
    });
  }
};

