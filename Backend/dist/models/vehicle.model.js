"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehicle = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const vehicleSchema = new mongoose_1.Schema({
    basicInfo: {
        brand: {
            type: String,
            required: true,
            trim: true,
        },
        model: {
            type: String,
            required: true,
            trim: true,
        },
        variant: {
            type: String,
            trim: true,
        },
        registrationNumber: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
        },
        vehicleType: {
            type: String,
            enum: ["Bike", "Scooter"],
            required: true,
        },
        manufacturingYear: {
            type: Number,
            required: true,
        },
    },
    specifications: {
        engineCC: {
            type: Number,
            min: 0,
        },
        fuelType: {
            type: String,
            enum: ["Petrol", "Electric"],
        },
        transmission: {
            type: String,
            enum: ["MANUAL", "AUTOMATIC"],
        },
        mileage: {
            type: Number,
            min: 0,
        },
        seatingCapacity: {
            type: Number,
            default: 2,
            min: 1,
        },
    },
    pricing: {
        pricePerDay: {
            type: Number,
            required: true,
            min: 0,
        },
        dailyKmLimit: {
            type: Number,
            required: true,
            min: 0,
        },
        extraKmCharge: {
            type: Number,
            required: true,
            min: 0,
        },
        lateReturnChargePerHour: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    images: [
        {
            url: {
                type: String,
                required: true,
            },
            publicId: {
                type: String,
            },
        },
    ],
    status: {
        type: String,
        enum: ["Available", "Booked", "Rented", "Mantainance", "Inactive"],
        default: "Available"
    }
}, { timestamps: true });
exports.Vehicle = mongoose_1.default.model("Vehicle", vehicleSchema);
//# sourceMappingURL=vehicle.model.js.map