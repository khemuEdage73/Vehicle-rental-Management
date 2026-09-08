import { Request, Response, NextFunction } from "express";
import { getDashboardStats } from "../services/dashboard.service";

export const getDashboardStatsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await getDashboardStats();

    return res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};