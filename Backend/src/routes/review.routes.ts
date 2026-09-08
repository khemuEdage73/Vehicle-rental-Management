import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import {
  createReviewController,
  getVehicleReviewsController,
  updateReviewController,
  deleteReviewController,
} from "../controllers/review.controller";

const router = Router();

router.post("/", protect, createReviewController);

router.get("/vehicle/:vehicleId", getVehicleReviewsController);


router.patch("/:id", protect, updateReviewController);

router.delete("/:id", protect, deleteReviewController);

export default router;
