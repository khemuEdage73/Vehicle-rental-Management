import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import {
  createVehicleController,
  getAllVehiclesController,
  getVehicleByIdController,
  updateVehicleController,
  checkVehicleAvailabilityController,
  deactivateVehicleController,
  getActiveVehiclesController,
  searchAvailableVehiclesController
} from "../controllers/vehicle.controller";
import upload from "../middlewares/upload.multer";

const router = Router();

router.post(
  "/addVehicle",
  protect,
  authorize("admin"),
  upload.array("images", 5),
  createVehicleController,
);
router.get("/fetchVehicles", getAllVehiclesController);
router.get("/fetchActiveVehicles",getActiveVehiclesController);
router.get("/search", searchAvailableVehiclesController);
router.get("/:id/availability", checkVehicleAvailabilityController);
router.get("/:id", getVehicleByIdController);
router.patch("/:id", protect, authorize("admin"), upload.array("images", 5), updateVehicleController);
router.patch(
  "/:id/deactivate",
  protect,
  authorize("admin"),
  deactivateVehicleController,
);


export default router;
