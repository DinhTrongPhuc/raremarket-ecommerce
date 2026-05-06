import { CategoryResponseDTO } from "@application/dtos";
import { IUseCase } from "@domain/interfaces";
import { CategoryRepository } from "@infrastructure/persistence/repositories/CategoryRepository";

export class ListCategoriesUseCase
  implements IUseCase<void, CategoryResponseDTO[]>
{
  constructor(private categoryRepository: CategoryRepository) {}

  async execute(): Promise<CategoryResponseDTO[]> {
    const categories = await this.categoryRepository.findActive();
    return categories.map((category) => {
      const response: CategoryResponseDTO = {
        id: category.id,
        name: category.name,
        slug: category.slug,
        isActive: category.isActive,
        createdAt: category.createdAt,
      };

      if (category.description !== undefined) {
        response.description = category.description;
      }
      if (category.image !== undefined) {
        response.image = category.image;
      }

      return response;
    });
  }
}
