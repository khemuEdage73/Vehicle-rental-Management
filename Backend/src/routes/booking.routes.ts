import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import {
  createBookingController,
  getBookingsController,
  getBookingByIdController,
  cancelBookingController,
  confirmBookingController,
  startBookingController,
  returnBookingController,
} from "../controllers/booking.controller";

const router = Router();

router.post("/", protect, createBookingController);
router.get("/my-bookings", protect, getBookingsController);
router.get("/:id", protect, getBookingByIdController);
router.patch("/:id/cancel", protect, cancelBookingController);
router.patch("/:id/confirm", protect, confirmBookingController);
router.patch("/:id/start", protect, startBookingController);
router.patch("/:id/return", protect, returnBookingController);


export default router;
