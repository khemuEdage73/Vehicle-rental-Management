import mongoose from "mongoose";
import Review, { IReview } from "../models/review.model";
import Booking from "../models/booking.model";
import { AppError } from "../utils/AppError";

interface CreateReviewData {
  vehicle: string;
  booking: string;
  rating: number;
  comment?: string;
}

export const createReview = async (
  userId: string,
  reviewData: CreateReviewData,
): Promise<IReview> => {
  const { vehicle, booking, rating, comment } = reviewData;

  if (
    !mongoose.Types.ObjectId.isValid(vehicle) ||
    !mongoose.Types.ObjectId.isValid(booking)
  ) {
    throw new AppError("Invalid vehicle or booking ID", 400);
  }

  // Find booking belonging to logged-in user
  const existingBooking = await Booking.findOne({
    _id: booking,
    user: userId,
  });

  if (!existingBooking) {
    throw new AppError("Booking not found", 404);
  }

  // Make sure booking belongs to the selected vehicle
  if (existingBooking.vehicle.toString() !== vehicle) {
    throw new AppError("Vehicle does not belong to this booking", 400);
  }

  // Review only after completed booking
  if (existingBooking.bookingStatus !== "Completed") {
    throw new AppError(
      "You can review a vehicle only after completing the booking",
      400,
    );
  }

  // Prevent duplicate review
  const existingReview = await Review.findOne({
    user: userId,
    booking,
  });

  if (existingReview) {
    throw new AppError("You have already reviewed this booking", 409);
  }

  // Validate rating
  if (rating < 1 || rating > 5) {
    throw new AppError("Rating must be between 1 and 5", 400);
  }

  const review = await Review.create({
    user: userId,
    vehicle,
    booking,
    rating,
    ...(comment !== undefined && { comment }),
  });

  return review;
};

export const getVehicleReviews = async (
  vehicleId: string,
): Promise<IReview[]> => {
  if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
    throw new AppError("Invalid vehicle ID", 400);
  }

  const reviews = await Review.find({
    vehicle: vehicleId,
    isActive: true,
  })
    .populate("user", "name")
    .sort({ createdAt: -1 });

  return reviews;
};

export const updateReview = async (
  reviewId: string,
  userId: string,
  reviewData: {
    rating?: number;
    comment?: string;
  },
): Promise<IReview> => {
  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new AppError("Invalid review ID", 400);
  }

  const review = await Review.findOne({
    _id: reviewId,
    user: userId,
    isActive: true,
  });

  if (!review) {
    throw new AppError("Review not found", 404);
  }

  if (reviewData.rating !== undefined) {
    if (reviewData.rating < 1 || reviewData.rating > 5) {
      throw new AppError("Rating must be between 1 and 5", 400);
    }

    review.rating = reviewData.rating;
  }

  if (reviewData.comment !== undefined) {
    review.comment = reviewData.comment;
  }

  await review.save();

  return review;
};


export const deleteReview = async (
  reviewId: string,
  userId: string
): Promise<IReview> => {
  if (!mongoose.Types.ObjectId.isValid(reviewId)) {
    throw new AppError("Invalid review ID", 400);
  }

  const review = await Review.findOne({
    _id: reviewId,
    user: userId,
    isActive: true,
  });

  if (!review) {
    throw new AppError("Review not found", 404);
  }

  review.isActive = false;

  await review.save();

  return review;
};
