import { Request, Response } from "express";
import {
  createReview,
  getVehicleReviews,
  updateReview,
  deleteReview
} from "../services/review.service";
import { AppError } from "../utils/AppError";

export const createReviewController = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const review = await createReview(req.userId, req.body);

    return res.status(201).json({
      success: true,
      message: "Review created successfully",
      data: review,
    });
  } catch (error) {
    console.error("Create review error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create review",
    });
  }
};

export const getVehicleReviewsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { vehicleId } = req.params;
    if (typeof vehicleId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid vehicle ID",
      });
    }

    const reviews = await getVehicleReviews(vehicleId);

    return res.status(200).json({
      success: true,
      message: "Reviews fetched successfully",
      data: reviews,
    });
  } catch (error) {
    console.error("Get vehicle reviews error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to fetch reviews",
    });
  }
};

export const updateReviewController = async (req: Request, res: Response) => {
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
        message: "Invalid review ID",
      });
    }

    const review = await updateReview(id, req.userId, req.body);

    return res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: review,
    });
  } catch (error) {
    console.error("Update review error:", error);

    const statusCode = error instanceof AppError ? error.statusCode : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update review",
    });
  }
};


export const deleteReviewController = async (
  req: Request,
  res: Response
) => {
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
        message: "Invalid review ID",
      });
    }

    await deleteReview(id, req.userId);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error("Delete review error:", error);

    const statusCode =
      error instanceof AppError
        ? error.statusCode
        : 500;

    return res.status(statusCode).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete review",
    });
  }
};
