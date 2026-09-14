import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { createPaymentController, verifyPaymentController } from "../controllers/payment.controller";

const router = Router();

router.post(
  "/create-order",
  protect,
  createPaymentController,
);

router.post(
  "/verify",
  protect,
  verifyPaymentController,
);

export default router;