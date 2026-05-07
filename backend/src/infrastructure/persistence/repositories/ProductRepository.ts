import { ProductModel, IProductDocument } from "../schemas.js";
import { IProductRepository } from "../../../domain/interfaces/index.js";
import { Product } from "../../../domain/entities/index.js";

export class ProductRepository implements IProductRepository {
  async create(data: Partial<Product>): Promise<Product> {
    try {
      const product = new ProductModel(data);
      const savedProduct = await product.save();
      return this.mapToEntity(savedProduct);
    } catch (error) {
      throw new Error(`Failed to create product: ${error}`);
    }
  }

  async findById(id: string): Promise<Product | null> {
    try {
      const product = await ProductModel.findById(id);
      return product ? this.mapToEntity(product) : null;
    } catch (error) {
      throw new Error(`Failed to find product: ${error}`);
    }
  }

  async findAll(page: number = 1, limit: number = 20): Promise<Product[]> {
    try {
      const skip = (page - 1) * limit;
      const products = await ProductModel.find({ isActive: true })
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });
      return products.map((product) => this.mapToEntity(product));
    } catch (error) {
      throw new Error(`Failed to find products: ${error}`);
    }
  }

  async findByCategory(category: string): Promise<Product[]> {
    try {
      const products = await ProductModel.find({ category, isActive: true });
      return products.map((product) => this.mapToEntity(product));
    } catch (error) {
      throw new Error(`Failed to find products by category: ${error}`);
    }
  }

  async findBySellerId(sellerId: string): Promise<Product[]> {
    try {
      const products = await ProductModel.find({ sellerId });
      return products.map((product) => this.mapToEntity(product));
    } catch (error) {
      throw new Error(`Failed to find products by seller: ${error}`);
    }
  }

  async search(query: string): Promise<Product[]> {
    try {
      const products = await ProductModel.find({
        $or: [
          { name: { $regex: query, $options: "i" } },
          { description: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
        ],
        isActive: true,
      });
      return products.map((product) => this.mapToEntity(product));
    } catch (error) {
      throw new Error(`Failed to search products: ${error}`);
    }
  }

  async update(id: string, data: Partial<Product>): Promise<Product | null> {
    try {
      const product = await ProductModel.findByIdAndUpdate(id, data, {
        new: true,
      });
      return product ? this.mapToEntity(product) : null;
    } catch (error) {
      throw new Error(`Failed to update product: ${error}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await ProductModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete product: ${error}`);
    }
  }

  private mapToEntity(doc: IProductDocument): Product {
    const product = new Product(
      doc._id.toString(),
      doc.name,
      doc.description,
      doc.price,
      doc.category,
      doc.sellerId.toString(),
      doc.stock,
    );
    product.images = doc.images || [];
    product.rating = doc.rating;
    product.totalReviews = doc.totalReviews;
    product.isFeatured = doc.isFeatured;
    product.isActive = doc.isActive;
    product.createdAt = doc.createdAt;
    product.updatedAt = doc.updatedAt;
    return product;
  }
}
