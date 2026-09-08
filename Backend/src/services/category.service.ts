import Category, { ICategory } from "../models/category.model";
import { AppError } from "../utils/AppError";

export const createCategory = async (
  categoryData: Partial<ICategory>,
): Promise<ICategory> => {
  if (!categoryData.name) {
    throw new AppError("Category name is required", 400);
  }

  const existingCategory = await Category.findOne({
    name: categoryData.name,
  });

  if (existingCategory) {
    throw new AppError("Category already exists", 409);
  }

  const category = await Category.create(categoryData);

  return category;
};

export const getAllCategories = async (): Promise<ICategory[]> => {
  const categories = await Category.find()
    .sort({ createdAt: -1 });

  return categories;
};