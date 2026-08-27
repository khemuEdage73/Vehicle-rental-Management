"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectToDB = async () => {
    try {
        const mongo_uri = process.env.MONGO_URI;
        if (!mongo_uri) {
            throw new Error("MONGO_URI is not defined");
        }
        await mongoose_1.default.connect(mongo_uri);
        console.log("Connected to DB successfully");
    }
    catch (error) {
        console.error("Connection to db failed", error);
    }
};
exports.default = connectToDB;
//# sourceMappingURL=database.js.map