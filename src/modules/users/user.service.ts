import userRepository from "./user.repository";

import {
  UserRepository,
  CreateUserData,
  UpdateUserData,
} from "./user.repository.interface";

import AppError from "../../utils/app-error";
import bcrypt from "bcryptjs";

export class UserService {
  constructor(
    private readonly repository: UserRepository
  ) {}

  async createUser(data: CreateUserData) {
    const existingUser = await this.repository.findByEmail(data.email);

    if (existingUser) {
      throw new AppError("Email already registered", 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return this.repository.create({
      ...data,
      password: hashedPassword,
    });
  }

  async getUserById(id: number) {
    const user = await this.repository.findById(id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  }

  async updateUser(id: number, data: UpdateUserData) {
    if (data.email) {
      const existingUser = await this.repository.findByEmail(data.email);

      if (existingUser && existingUser.id !== id) {
        throw new AppError("Email already registered", 409);
      }
    }

    const updatedUser = await this.repository.update(id, data);

    if (!updatedUser) {
      throw new AppError("User not found", 404);
    }

    return updatedUser;
  }
}

export default new UserService(userRepository);
