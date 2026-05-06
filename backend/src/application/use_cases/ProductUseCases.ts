import { ProductRepository } from "@infrastructure/persistence/repositories/ProductRepository";
import {
  CreateProductDTO,
  UpdateProductDTO,
  ProductResponseDTO,
  ProductsFilterDTO,
} from "@application/dtos";
import { IUseCase } from "@domain/interfaces";
import { v4 as uuidv4 } from "uuid";

export class CreateProductUseCase implements IUseCase<
  CreateProductDTO & { sellerId: string },
  ProductResponseDTO
> {
  constructor(private productRepository: ProductRepository) {}

  async execute(
    request: CreateProductDTO & { sellerId: string },
  ): Promise<ProductResponseDTO> {
    const product = await this.productRepository.create({
      id: uuidv4(),
      name: request.name,
      description: request.description,
      price: request.price,
      category: request.category,
      sellerId: request.sellerId,
      stock: request.stock,
      images: request.images || [],
    });

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      sellerId: product.sellerId,
      images: product.images,
      stock: product.stock,
      rating: product.rating,
      totalReviews: product.totalReviews,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      createdAt: product.createdAt,
    };
  }
}

export class GetProductUseCase implements IUseCase<string, ProductResponseDTO> {
  constructor(private productRepository: ProductRepository) {}

  async execute(productId: string): Promise<ProductResponseDTO> {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new Error("Product not found");
    }

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      sellerId: product.sellerId,
      images: product.images,
      stock: product.stock,
      rating: product.rating,
      totalReviews: product.totalReviews,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      createdAt: product.createdAt,
    };
  }
}

export class ListProductsUseCase implements IUseCase<ProductsFilterDTO, any> {
  constructor(private productRepository: ProductRepository) {}

  async execute(request: ProductsFilterDTO): Promise<any> {
    const page = request.page || 1;
    const limit = request.limit || 20;

    let products = await this.productRepository.findAll(page, limit);

    if (request.search) {
      products = await this.productRepository.search(request.search);
    }

    if (request.category) {
      products = await this.productRepository.findByCategory(request.category);
    }

    if (request.minPrice || request.maxPrice) {
      products = products.filter((p) => {
        if (request.minPrice && p.price < request.minPrice) return false;
        if (request.maxPrice && p.price > request.maxPrice) return false;
        return true;
      });
    }

    if (request.sortBy === "price") {
      products.sort((a, b) =>
        request.sortOrder === "asc" ? a.price - b.price : b.price - a.price,
      );
    } else if (request.sortBy === "rating") {
      products.sort((a, b) =>
        request.sortOrder === "asc" ? a.rating - b.rating : b.rating - a.rating,
      );
    }

    return {
      data: products.map((p) => ({
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
        sellerId: p.sellerId,
        images: p.images,
        stock: p.stock,
        rating: p.rating,
        totalReviews: p.totalReviews,
        isFeatured: p.isFeatured,
        createdAt: p.createdAt,
      })),
      total: products.length,
      page,
      limit,
    };
  }
}

export class UpdateProductUseCase implements IUseCase<
  { id: string; data: UpdateProductDTO },
  ProductResponseDTO
> {
  constructor(private productRepository: ProductRepository) {}

  async execute(request: {
    id: string;
    data: UpdateProductDTO;
  }): Promise<ProductResponseDTO> {
    const product = await this.productRepository.update(
      request.id,
      request.data,
    );
    if (!product) {
      throw new Error("Product not found");
    }

    return {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      sellerId: product.sellerId,
      images: product.images,
      stock: product.stock,
      rating: product.rating,
      totalReviews: product.totalReviews,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      createdAt: product.createdAt,
    };
  }
}
