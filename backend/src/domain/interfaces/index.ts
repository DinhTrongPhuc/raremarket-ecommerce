export interface IEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRepository<T extends IEntity> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findAll(page?: number, limit?: number): Promise<T[]>;
  update(id: string, data: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}

export interface IUserRepository extends IRepository<any> {
  findByEmail(email: string): Promise<any | null>;
  findByUsername(username: string): Promise<any | null>;
}

export interface IProductRepository extends IRepository<any> {
  findByCategory(category: string): Promise<any[]>;
  findBySellerId(sellerId: string): Promise<any[]>;
  search(query: string): Promise<any[]>;
}

export interface IOrderRepository extends IRepository<any> {
  findByUserId(userId: string): Promise<any[]>;
  findBySellerId(sellerId: string): Promise<any[]>;
}

export interface ICategoryRepository extends IRepository<any> {
  findBySlug(slug: string): Promise<any | null>;
  findByName(name: string): Promise<any | null>;
  findActive(): Promise<any[]>;
}

export interface IReviewRepository extends IRepository<any> {
  findByProductId(productId: string): Promise<any[]>;
  findByUserAndProduct(userId: string, productId: string): Promise<any | null>;
}

export interface IUseCase<IRequest, IResponse> {
  execute(request: IRequest): Promise<IResponse>;
}
