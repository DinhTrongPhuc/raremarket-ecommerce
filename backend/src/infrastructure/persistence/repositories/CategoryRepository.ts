import { CategoryModel, ICategoryDocument } from "../schemas.js";
import { ICategoryRepository } from "../../../domain/interfaces/index.js";
import { Category } from "../../../domain/entities/index.js";

export class CategoryRepository implements ICategoryRepository {
  async create(data: Partial<Category>): Promise<Category> {
    try {
      const category = new CategoryModel(data);
      const savedCategory = await category.save();
      return this.mapToEntity(savedCategory);
    } catch (error) {
      throw new Error(`Failed to create category: ${error}`);
    }
  }

  async findById(id: string): Promise<Category | null> {
    try {
      const category = await CategoryModel.findById(id);
      return category ? this.mapToEntity(category) : null;
    } catch (error) {
      throw new Error(`Failed to find category: ${error}`);
    }
  }

  async findAll(page: number = 1, limit: number = 100): Promise<Category[]> {
    try {
      const skip = (page - 1) * limit;
      const categories = await CategoryModel.find()
        .sort({ name: 1 })
        .skip(skip)
        .limit(limit);
      return categories.map((category) => this.mapToEntity(category));
    } catch (error) {
      throw new Error(`Failed to find categories: ${error}`);
    }
  }

  async findActive(): Promise<Category[]> {
    try {
      const categories = await CategoryModel.find({ isActive: true }).sort({
        name: 1,
      });
      return categories.map((category) => this.mapToEntity(category));
    } catch (error) {
      throw new Error(`Failed to find active categories: ${error}`);
    }
  }

  async findBySlug(slug: string): Promise<Category | null> {
    try {
      const category = await CategoryModel.findOne({ slug });
      return category ? this.mapToEntity(category) : null;
    } catch (error) {
      throw new Error(`Failed to find category by slug: ${error}`);
    }
  }

  async findByName(name: string): Promise<Category | null> {
    try {
      const category = await CategoryModel.findOne({ name });
      return category ? this.mapToEntity(category) : null;
    } catch (error) {
      throw new Error(`Failed to find category by name: ${error}`);
    }
  }

  async update(id: string, data: Partial<Category>): Promise<Category | null> {
    try {
      const category = await CategoryModel.findByIdAndUpdate(id, data, {
        new: true,
      });
      return category ? this.mapToEntity(category) : null;
    } catch (error) {
      throw new Error(`Failed to update category: ${error}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await CategoryModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete category: ${error}`);
    }
  }

  private mapToEntity(doc: ICategoryDocument): Category {
    const category = new Category(doc._id.toString(), doc.name, doc.slug);
    if (doc.description !== undefined) {
      category.description = doc.description;
    }
    if (doc.image !== undefined) {
      category.image = doc.image;
    }
    category.isActive = doc.isActive;
    category.createdAt = doc.createdAt;
    category.updatedAt = doc.updatedAt;
    return category;
  }
}
