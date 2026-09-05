import { Request, Response, NextFunction } from "express";
import User from "../models/user.model";

export const authorize = (...allowedRoles: ("user" | "admin")[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const user = await User.findById(req.userId).select("role status");

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      if (user.status !== "active") {
        return res.status(403).json({
          success: false,
          message: "User account is inactive",
        });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      next();
    } catch (error) {
      console.error("Authorization error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to authorize user",
      });
    }
  };
};