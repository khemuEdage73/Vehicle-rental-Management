import { Request, Response } from "express";
import {
  createLocation,
  getAllLocations,
} from "../services/location.service";

export const createLocationController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const location = await createLocation(req.body);

  res.status(201).json({
    success: true,
    message: "Location created successfully",
    data: location,
  });
};

export const getAllLocationsController = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const locations = await getAllLocations();

  res.status(200).json({
    success: true,
    data: locations,
  });
};