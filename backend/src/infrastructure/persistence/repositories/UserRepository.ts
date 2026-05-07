import { UserModel, IUserDocument } from "../schemas.js";
import { IUserRepository } from "../../../domain/interfaces/index.js";
import { User } from "../../../domain/entities/index.js";
import { v4 as uuidv4 } from "uuid";

export class UserRepository implements IUserRepository {
  async create(data: Partial<User>): Promise<User> {
    try {
      const user = new UserModel({
        ...data,
      });
      const savedUser = await user.save();
      return this.mapToEntity(savedUser);
    } catch (error) {
      throw new Error(`Failed to create user: ${error}`);
    }
  }

  async findById(id: string): Promise<User | null> {
    try {
      const user = await UserModel.findOne({ _id: id });
      return user ? this.mapToEntity(user) : null;
    } catch (error) {
      throw new Error(`Failed to find user: ${error}`);
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const user = await UserModel.findOne({ email });
      return user ? this.mapToEntity(user) : null;
    } catch (error) {
      throw new Error(`Failed to find user by email: ${error}`);
    }
  }

  async findByUsername(username: string): Promise<User | null> {
    try {
      const user = await UserModel.findOne({ username });
      return user ? this.mapToEntity(user) : null;
    } catch (error) {
      throw new Error(`Failed to find user by username: ${error}`);
    }
  }

  async findAll(page: number = 1, limit: number = 20): Promise<User[]> {
    try {
      const skip = (page - 1) * limit;
      const users = await UserModel.find().skip(skip).limit(limit);
      return users.map((user: IUserDocument) => this.mapToEntity(user));
    } catch (error) {
      throw new Error(`Failed to find users: ${error}`);
    }
  }

  async update(id: string, data: Partial<User>): Promise<User | null> {
    try {
      const user = await UserModel.findByIdAndUpdate(id, data, { new: true });
      return user ? this.mapToEntity(user) : null;
    } catch (error) {
      throw new Error(`Failed to update user: ${error}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await UserModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete user: ${error}`);
    }
  }

  private mapToEntity(doc: IUserDocument): User {
    const user = new User(
      doc._id.toString(),
      doc.username,
      doc.email,
      doc.password,
      doc.firstName,
      doc.lastName,
      doc.role,
    );
    user.avatar = doc.avatar;
    user.phone = doc.phone;
    user.address = doc.address;
    user.city = doc.city;
    user.country = doc.country;
    user.isVerified = doc.isVerified;
    user.isBanned = doc.isBanned;
    user.createdAt = doc.createdAt;
    user.updatedAt = doc.updatedAt;
    return user;
  }
}
