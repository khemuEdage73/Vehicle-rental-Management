import { Request, Response } from "express";
import {
  createCategory,
  getAllCategories,
} from "../services/category.service";

export const createCategoryController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const category = await createCategory(req.body);

  res.status(201).json({
    success: true,
    message: "Category created successfully",
    data: category,
  });
};

export const getAllCategoriesController = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  const categories = await getAllCategories();

  res.status(200).json({
    success: true,
    data: categories,
  });
};