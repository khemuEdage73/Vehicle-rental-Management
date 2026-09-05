import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";



export const protect = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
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
    const decoded = jwt.verify(
      accessToken,
      process.env.JWT_ACCESS_SECRET as string
    );

    // Check that decoded payload contains userId
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !("userId" in decoded) ||
      typeof decoded.userId !== "string"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid access token",
      });
    }

    // Store userId in request
    req.userId = decoded.userId;
    // console.log("middleware req", req.userId)

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};




