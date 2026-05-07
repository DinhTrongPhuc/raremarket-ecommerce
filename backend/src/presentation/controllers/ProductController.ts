import { Request, Response } from "express";
import {
  CreateProductUseCase,
  GetProductUseCase,
  ListProductsUseCase,
  UpdateProductUseCase,
} from "./../../application/use_cases/ProductUseCases";
import { ProductRepository } from "./../../infrastructure/persistence/repositories/ProductRepository";
import {
  CreateProductDTO,
  UpdateProductDTO,
  ProductsFilterDTO,
} from "./";
import { CategoryRepository } from "./../../infrastructure/persistence/repositories/CategoryRepository";

const productRepository = new ProductRepository();
const categoryRepository = new CategoryRepository();

export class ProductController {
  async createProduct(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { name, description, price, category, stock, images } = req.body;

      const existingCategory = await categoryRepository.findByName(category);
      if (!existingCategory || !existingCategory.isActive) {
        return res.status(400).json({ message: "Invalid product category" });
      }

      const createProductUseCase = new CreateProductUseCase(productRepository);
      const product = await createProductUseCase.execute({
        name,
        description,
        price,
        category,
        stock,
        images,
        sellerId: userId,
      });

      res.status(201).json({
        message: "Product created successfully",
        product,
      });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async getProduct(req: Request, res: Response): Promise<any> {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      const getProductUseCase = new GetProductUseCase(productRepository);
      const product = await getProductUseCase.execute(id);

      return res.json({
        message: "Product retrieved successfully",
        product,
      });
    } catch (error) {
      return res.status(404).json({ message: (error as Error).message });
    }
  }

  async listProducts(req: Request, res: Response): Promise<any> {
    try {
      const {
        category,
        minPrice,
        maxPrice,
        search,
        page = 1,
        limit = 20,
        sortBy,
        sortOrder,
      } = req.query;

      const listProductsUseCase = new ListProductsUseCase(productRepository);
      const products = await listProductsUseCase.execute({
        category: category as string,
        minPrice: minPrice ? Number(minPrice) : 0,
        maxPrice: maxPrice ? Number(maxPrice) : Number.MAX_SAFE_INTEGER,
        search: search as string,
        page: Number(page),
        limit: Number(limit),
        sortBy: sortBy as string,
        sortOrder: (sortOrder as "asc" | "desc") || "desc",
      });

      return res.json({
        message: "Products retrieved successfully",
        ...products,
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  async updateProduct(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!id) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      // Verify ownership
      const product = await productRepository.findById(id);
      if (!product || product.sellerId !== userId) {
        return res
          .status(403)
          .json({ message: "You can only update your own products" });
      }

      if (req.body.category) {
        const existingCategory = await categoryRepository.findByName(
          req.body.category,
        );
        if (!existingCategory || !existingCategory.isActive) {
          return res.status(400).json({ message: "Invalid product category" });
        }
      }

      const updateProductUseCase = new UpdateProductUseCase(productRepository);
      const updatedProduct = await updateProductUseCase.execute({
        id,
        data: req.body,
      });

      return res.json({
        message: "Product updated successfully",
        product: updatedProduct,
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  async deleteProduct(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!id) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      // Verify ownership
      const product = await productRepository.findById(id);
      if (!product || product.sellerId !== userId) {
        return res
          .status(403)
          .json({ message: "You can only delete your own products" });
      }

      await productRepository.delete(id);

      return res.json({
        message: "Product deleted successfully",
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }
}

export const productController = new ProductController();
