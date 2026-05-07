import { Request, Response } from "express";
import { ListCategoriesUseCase } from "./../../application/use_cases/CategoryUseCases";
import { CategoryRepository } from "./../../infrastructure/persistence/repositories/CategoryRepository";

const categoryRepository = new CategoryRepository();

export class CategoryController {
  async listCategories(req: Request, res: Response): Promise<any> {
    try {
      const listCategoriesUseCase = new ListCategoriesUseCase(categoryRepository);
      const categories = await listCategoriesUseCase.execute();

      return res.json({
        message: "Categories retrieved successfully",
        data: categories,
        total: categories.length,
      });
    } catch (error) {
      return res.status(500).json({ message: (error as Error).message });
    }
  }
}

export const categoryController = new CategoryController();
