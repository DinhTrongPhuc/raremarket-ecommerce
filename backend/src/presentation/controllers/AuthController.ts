import { Request, Response } from "express";
import {
  CreateUserUseCase,
  LoginUseCase,
  GetUserUseCase,
} from "../../application/use_cases/UserUseCases.js";
import { UserRepository } from "../../infrastructure/persistence/repositories/UserRepository.js";
import { TokenService, ValidationService } from "../../infrastructure/services/index.js";
import { CreateUserDTO, LoginDTO } from "../../application/dtos/index.js";

const userRepository = new UserRepository();
const tokenService = new TokenService();
const validationService = new ValidationService();

export class AuthController {
  async register(req: Request, res: Response): Promise<any> {
    try {
      const { username, email, password, firstName, lastName, role } = req.body;

      // Validation
      if (!validationService.validateEmail(email)) {
        return res.status(400).json({ message: "Invalid email format" });
      }

      if (!validationService.validateUsername(username)) {
        return res.status(400).json({
          message:
            "Username must be 3-30 characters, alphanumeric and underscore only",
        });
      }

      if (!validationService.validatePassword(password)) {
        return res.status(400).json({
          message:
            "Password must be at least 6 characters with uppercase, lowercase, and numbers",
        });
      }

      const createUserUseCase = new CreateUserUseCase(userRepository);
      const user = await createUserUseCase.execute({
        username,
        email,
        password,
        firstName,
        lastName,
        role,
      });

      res.status(201).json({
        message: "User registered successfully",
        user,
      });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async login(req: Request, res: Response): Promise<any> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const loginUseCase = new LoginUseCase(userRepository);
      const user = await loginUseCase.execute({ email, password });

      const token = tokenService.generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      res.json({
        message: "Login successful",
        user,
        token,
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      });
    } catch (error) {
      res.status(401).json({ message: (error as Error).message });
    }
  }

  async getProfile(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const getUserUseCase = new GetUserUseCase(userRepository);
      const user = await getUserUseCase.execute(userId);

      res.json({
        message: "Profile retrieved successfully",
        user,
      });
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  }

  async updateProfile(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const user = await userRepository.update(userId, req.body);

      res.json({
        message: "Profile updated successfully",
        user,
      });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }
}

export const authController = new AuthController();
