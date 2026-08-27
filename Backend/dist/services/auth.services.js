"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_model_1 = __importDefault(require("../models/user.model"));
const registerUser = async (data) => {
    const { name, email, phone, password } = data;
    const existEmail = await user_model_1.default.findOne({ email });
    if (existEmail) {
        throw new Error("Email already registered");
    }
    const existPhone = await user_model_1.default.findOne({ phone });
    if (existPhone) {
        throw new Error("Phone number already registered");
    }
    //hash Password
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    //create User
    const user = await user_model_1.default.create({
        name,
        email,
        phone,
        password: hashedPassword
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status
    };
};
exports.registerUser = registerUser;
//# sourceMappingURL=auth.services.js.map