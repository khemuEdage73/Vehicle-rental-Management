"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createVehicle = void 0;
const vehicle_model_1 = require("../models/vehicle.model");
const AppError_1 = require("../utils/AppError");
const createVehicle = async (vehicleData) => {
    const registrationNumber = vehicleData.basicInfo?.registrationNumber;
    if (!registrationNumber) {
        throw new AppError_1.AppError("Registration number is required", 400);
    }
    const existingVehicle = await vehicle_model_1.Vehicle.findOne({
        "basicInfo.registrationNumber": registrationNumber,
    });
    if (existingVehicle) {
        throw new AppError_1.AppError("Vehicle with this registration number already exists", 409);
    }
    const vehicle = await vehicle_model_1.Vehicle.create(vehicleData);
    return vehicle;
};
exports.createVehicle = createVehicle;
// We use Partial<IVehicle> because we don't necessarily want to force
//  TypeScript to require every property at this layer. Mongoose will perform the schema-level validation.
//# sourceMappingURL=vehicle.service.js.map