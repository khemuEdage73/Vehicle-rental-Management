import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import {
  createBookingController,
  getBookingsController,
  getBookingByIdController,
  cancelBookingController,
  confirmBookingController,
  startBookingController,
  returnBookingController,
  checkAvailabilityController,
  getAllBookingsController,
  getAdminBookingByIdController,
} from "../controllers/booking.controller";

const router = Router();

router.post("/check-availability", checkAvailabilityController);
router.post("/", protect, createBookingController);
router.get("/my-bookings", protect, getBookingsController);
router.get("/", protect, authorize("admin"), getAllBookingsController);
router.get(
  "/admin/:id",
  protect,
  authorize("admin"),
  getAdminBookingByIdController,
);
router.get("/:id", protect, getBookingByIdController);
router.get("/:id", protect, getBookingByIdController);
router.patch("/:id/cancel", protect, cancelBookingController);
router.patch(
  "/:id/confirm",
  protect,
  authorize("admin"),
  confirmBookingController,
);
router.patch("/:id/start", protect, authorize("admin"), startBookingController);
router.patch(
  "/:id/return",
  protect,
  authorize("admin"),
  returnBookingController,
);

export default router;
