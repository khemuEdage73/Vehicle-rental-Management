import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import {
  createVehicle,
  getAllVehicles,
  getVehicle,
  updateVehicle,
  checkVehicleAvailability,
  deactivateVehicle,
  getActiveVehicles,
  searchAvailableVehicles
} from "../services/vehicle.service";
import { uploadToCloudinary } from "../utils/cloudinaryUploads";

export const createVehicleController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const files = req.files as Express.Multer.File[] | undefined;

    const uploadedImages = [];

    if (files && files.length > 0) {
      for (const file of files) {
        const result = await uploadToCloudinary(
          file.buffer,
          "vehicle-rental/vehicles",
        );

        uploadedImages.push({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    }

    const vehicleData = {
      ...req.body,

      basicInfo: JSON.parse(req.body.basicInfo),
      specifications: JSON.parse(req.body.specifications),
      pricing: JSON.parse(req.body.pricing),

      locations: Array.isArray(req.body.locations)
        ? req.body.locations
        : [req.body.locations],

      images: uploadedImages,
    };

    const vehicle = await createVehicle(vehicleData);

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
    const vehicleId = req.params.id;
    if (typeof vehicleId !== "string") {
      throw new AppError("Vehicle ID is required", 400);
    }
    const vehicle = await getVehicle(vehicleId);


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

export const updateVehicleController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const vehicleId = req.params.id;

    if (typeof vehicleId !== "string") {
      throw new AppError("Vehicle ID is required", 400);
    }

    const files = (req.files as Express.Multer.File[]) || [];

    const uploadedImages = [];

    if (files.length > 0) {
      for (const file of files) {
        const result = await uploadToCloudinary(
          file.buffer,
          "vehicle-rental/vehicles",
        );

        uploadedImages.push({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    }

    const vehicleData = {
      basicInfo: JSON.parse(req.body.basicInfo),
      specifications: JSON.parse(req.body.specifications),
      pricing: JSON.parse(req.body.pricing),
      category: req.body.category,
      locations: Array.isArray(req.body.locations)
        ? req.body.locations
        : [req.body.locations],
      status: req.body.status,
      ...(uploadedImages.length > 0 && {
        images: uploadedImages,
      }),
    };

    const updatedVehicle = await updateVehicle(
      vehicleId,
      vehicleData,
    );

    return res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    });
  } catch (error) {
    next(error);
  }
};

export const deactivateVehicleController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      throw new AppError("Invalid vehicle ID", 400);
    }

    const vehicle = await deactivateVehicle(id);

    return res.status(200).json({
      success: true,
      message: "Vehicle deactivated successfully",
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

export const checkVehicleAvailabilityController = async (
  req: Request,
  res: Response,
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

    if (typeof pickupDate !== "string" || typeof returnDate !== "string") {
      return res.status(400).json({
        success: false,
        message: "Pickup date and return date are required",
      });
    }

    const available = await checkVehicleAvailability(
      id,
      new Date(pickupDate),
      new Date(returnDate),
    );

    return res.status(200).json({
      success: true,
      data: {
        available,
      },
    });
  } catch (error) {
    console.error("Check vehicle availability error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to check vehicle availability",
    });
  }
};


export const getActiveVehiclesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const vehicles = await getActiveVehicles();

    return res.status(200).json({
      success: true,
      message: "Active vehicles fetched successfully",
      data: vehicles,
    });
  } catch (error) {
    next(error);
  }
};


export const searchAvailableVehiclesController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { location, pickupDate, pickupTime, dropoffDate, dropoffTime } =
      req.query;

    if (
      typeof location !== "string" ||
      typeof pickupDate !== "string" ||
      typeof pickupTime !== "string" ||
      typeof dropoffDate !== "string" ||
      typeof dropoffTime !== "string"
    ) {
      throw new AppError("All search fields are required", 400);
    }

    const pickupDateTime = new Date(`${pickupDate}T${pickupTime}`);
    const dropoffDateTime = new Date(`${dropoffDate}T${dropoffTime}`);

    if (
      Number.isNaN(pickupDateTime.getTime()) ||
      Number.isNaN(dropoffDateTime.getTime())
    ) {
      throw new AppError("Invalid date or time", 400);
    }

    if (dropoffDateTime <= pickupDateTime) {
      throw new AppError(
        "Return date and time must be after pickup",
        400,
      );
    }

    const vehicles = await searchAvailableVehicles(
      location,
      pickupDateTime,
      dropoffDateTime,
    );

    return res.status(200).json({
      success: true,
      data: vehicles,
    });
  } catch (error) {
    next(error);
  }
};