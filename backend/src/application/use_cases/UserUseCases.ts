import { UserRepository } from "@infrastructure/persistence/repositories/UserRepository";
import { CreateUserDTO, UserResponseDTO } from "@application/dtos";
import { IUseCase } from "@domain/interfaces";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";

export class CreateUserUseCase implements IUseCase<
  CreateUserDTO,
  UserResponseDTO
> {
  constructor(private userRepository: UserRepository) {}

  async execute(request: CreateUserDTO): Promise<UserResponseDTO> {
    // Check if user exists
    const existingUser = await this.userRepository.findByEmail(request.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(request.password, 10);

    // Create user
    const user = await this.userRepository.create({
      id: uuidv4(),
      username: request.username,
      email: request.email,
      password: hashedPassword,
      firstName: request.firstName,
      lastName: request.lastName,
      role: request.role || "buyer",
    });

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      phone: user.phone,
      address: user.address,
      city: user.city,
      country: user.country,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
    };
  }
}

export class LoginUseCase implements IUseCase<
  { email: string; password: string },
  any
> {
  constructor(private userRepository: UserRepository) {}

  async execute(request: { email: string; password: string }): Promise<any> {
    const user = await this.userRepository.findByEmail(request.email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(
      request.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    if (user.isBanned) {
      throw new Error("Your account has been banned");
    }

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isVerified: user.isVerified,
    };
  }
}

export class GetUserUseCase implements IUseCase<string, UserResponseDTO> {
  constructor(private userRepository: UserRepository) {}

  async execute(userId: string): Promise<UserResponseDTO> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      phone: user.phone,
      address: user.address,
      city: user.city,
      country: user.country,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
    };
  }
}
