import { Router } from "express";
import { createLocationController, getAllLocationsController } from "../controllers/location.controller";
import { protect } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";


const router = Router();

router.post("/add", protect, authorize("admin"), createLocationController)
router.get("/", getAllLocationsController);


export default router;