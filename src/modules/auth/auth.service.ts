import bcrypt from "bcryptjs";
import userRepository from "../users/user.repository";
import type { UserRepository } from "../users/user.repository.interface";
import AppError from "../../utils/app-error";
import { generateToken } from "../../utils/jwt";

export class AuthService {
  constructor(
    private readonly repository: UserRepository
  ) {}

  async login(email: string, password: string) {
    const user = await this.repository.findByEmailWithPassword(email);

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password", 401);
    }

    const token = generateToken(user.id);

    const { password: _, ...userData } = user;

    return {
      user: userData,
      token,
    };
  }
}

export default new AuthService(userRepository);