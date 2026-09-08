import { Router } from "express";
import { getDashboardStatsController } from "../controllers/dashboard.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", getDashboardStatsController);

export default router;