import { Router } from "express";
import { createVehicleController,
      getAllVehiclesController,
      getVehicleByIdController,
      updateVehicleController,
      checkVehicleAvailabilityController } from "../controllers/vehicle.controller";


const router = Router();

router.post("/addVehicle", createVehicleController);
router.get("/fetchVehicles", getAllVehiclesController);
router.get(
  "/:id/availability",
  checkVehicleAvailabilityController
);
router.get("/:id", getVehicleByIdController);
router.patch("/:id", updateVehicleController);



export default router;      