"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access token is required",
            });
        }
        // Remove "Bearer " from the authorization header
        const accessToken = authHeader.substring(7);
        // Verify access token
        const decoded = jsonwebtoken_1.default.verify(accessToken, process.env.JWT_ACCESS_SECRET);
        // Check that decoded payload contains userId
        if (typeof decoded !== "object" ||
            decoded === null ||
            !("userId" in decoded) ||
            typeof decoded.userId !== "string") {
            return res.status(401).json({
                success: false,
                message: "Invalid access token",
            });
        }
        // Store userId in request
        req.userId = decoded.userId;
        // console.log("middleware req", req.userId)
        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token",
        });
    }
};
exports.protect = protect;
//# sourceMappingURL=auth.middleware.js.map