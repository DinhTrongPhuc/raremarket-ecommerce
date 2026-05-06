import jwt, { SignOptions, JwtPayload } from "jsonwebtoken";

export class TokenService {
  private jwtSecret: string;
  private jwtExpiresIn: string;

  constructor() {
    this.jwtSecret = process.env.JWT_SECRET || "your_jwt_secret_key_here";
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || "7d";
  }

  generateToken(payload: object): string {
    const options: SignOptions = {
      expiresIn: this.jwtExpiresIn as any,
    };
    return jwt.sign(payload, this.jwtSecret, options);
  }

  verifyToken(token: string): any {
    try {
      return jwt.verify(token, this.jwtSecret);
    } catch (error) {
      throw new Error("Invalid or expired token");
    }
  }

  decodeToken(token: string): any {
    return jwt.decode(token);
  }
}

export class DatabaseService {
  private connectionString: string;

  constructor() {
    this.connectionString =
      process.env.MONGODB_URI || "mongodb://localhost:27017/raremarket";
  }

  getConnectionString(): string {
    return this.connectionString;
  }

  async connect(): Promise<void> {
    try {
      const mongoose = await import("mongoose");
      await mongoose.default.connect(this.connectionString);
      console.log("Connected to MongoDB");
    } catch (error) {
      console.error("Failed to connect to MongoDB:", error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      const mongoose = await import("mongoose");
      await mongoose.default.disconnect();
      console.log("Disconnected from MongoDB");
    } catch (error) {
      console.error("Failed to disconnect from MongoDB:", error);
      throw error;
    }
  }
}

export class FileService {
  private uploadPath: string;

  constructor() {
    this.uploadPath = process.env.UPLOAD_PATH || "./uploads";
  }

  getUploadPath(): string {
    return this.uploadPath;
  }

  async saveFile(file: any): Promise<string> {
    // Implementation for file saving
    // This is a placeholder
    return `${this.uploadPath}/${file.filename}`;
  }

  async deleteFile(filePath: string): Promise<boolean> {
    // Implementation for file deletion
    // This is a placeholder
    return true;
  }
}

export class ValidationService {
  validateEmail(email: string): boolean {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(.\w{2,3})+$/;
    return emailRegex.test(email);
  }

  validatePassword(password: string): boolean {
    // At least 6 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    return passwordRegex.test(password);
  }

  validatePhoneNumber(phone: string): boolean {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ""));
  }

  validateUsername(username: string): boolean {
    // 3-30 characters, alphanumeric and underscore only
    const usernameRegex = /^[a-zA-Z0-9_]{3,30}$/;
    return usernameRegex.test(username);
  }
}
