import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";
import {
  createBooking,
  getBookings,
  getBookingById,
  cancelBooking,
  confirmBooking,
  startBooking,
  returnBooking,
  checkAvailability,
  getAllBookings,
  getAdminBookingById
} from "../services/booking.service";

export const createBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const booking = await createBooking(req.userId, req.body);

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    return res
      .status(
        error instanceof Error && "statusCode" in error
          ? (error as any).statusCode
          : 500,
      )
      .json({
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to create booking",
      });
  }
};

export const getBookingsController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unathorized",
      });
    }

    const bookings = await getBookings(req.userId);

    return res.status(200).json({
      success: true,
      message: "Booking fetched successfully",
      data: bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch bookings",
    });
  }
};

export const getBookingByIdController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unathorized",
      });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await getBookingById(id, req.userId);

    return res.status(200).json({
      success: true,
      message: "Booking fetched successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Get booking error:", error);

    return res.status(404).json({
      success: false,
      message: error instanceof Error ? error.message : "Booking not found",
    });
  }
};

export const cancelBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await cancelBooking(id, req.userId);

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Cancel booking error:", error);

    return res.status(error instanceof AppError ? error.statusCode : 500).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to cancel booking",
    });
  }
};

export const confirmBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await confirmBooking(id, req.userId);

    return res.status(200).json({
      success: true,
      message: "Booking confirmed successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Confirm booking error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to confirm booking",
    });
  }
};

export const startBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const { odometer, images } = req.body;

    if (typeof odometer !== "number") {
      return res.status(400).json({
        success: false,
        message: "Odometer reading is required",
      });
    }

    const booking = await startBooking(id, req.userId, odometer, images);

    return res.status(200).json({
      success: true,
      message: "Rental started successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Start booking error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to start rental",
    });
  }
};

export const returnBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (typeof id !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const { odometer, images, damageCharge } = req.body;

    if (typeof odometer !== "number") {
      return res.status(400).json({
        success: false,
        message: "Return odometer reading is required",
      });
    }

    if (images !== undefined && !Array.isArray(images)) {
      return res.status(400).json({
        success: false,
        message: "Images must be an array",
      });
    }

    if (damageCharge !== undefined && typeof damageCharge !== "number") {
      return res.status(400).json({
        success: false,
        message: "Damage charge must be a number",
      });
    }

    const booking = await returnBooking(
      id,
      req.userId,
      odometer,
      images ?? [],
      damageCharge ?? 0,
    );

    return res.status(200).json({
      success: true,
      message: "Vehicle returned successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Return booking error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to return vehicle",
    });
  }
};



export const checkAvailabilityController = async (
  req: Request,
  res: Response,
) => {
  try {
    const {
      vehicle,
      pickupLocation,
      pickupDate,
      expectedReturnDate,
    } = req.body;

    if (
      !vehicle ||
      !pickupLocation ||
      !pickupDate ||
      !expectedReturnDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Vehicle, pickup location and dates are required",
      });
    }

    const result = await checkAvailability(
      vehicle,
      pickupLocation,
      pickupDate,
      expectedReturnDate,
    );

    return res.status(200).json({
      success: true,
      message: result.message,
      data: {
        available: result.available,
      },
    });
  } catch (error) {
    console.error("Check availability error:", error);

    const statusCode =
      error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to check availability",
    });
  }
};


export const getAllBookingsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookings = await getAllBookings();

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};



export const getAdminBookingByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await getAdminBookingById(id);

    return res.status(200).json({
      success: true,
      message: "Booking fetched successfully",
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};