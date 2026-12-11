import userRepository from "./user.repository";
import AppError from "../../utils/app-error";
import bcrypt from "bcryptjs";

class UserService {
  async createUser(data: {
    name: string;
    email: string;
    password: string;
  }) {
    const existingUser = await userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new AppError("Email already registered", 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    return userRepository.create({
        ...data,
        password: hashedPassword,
    });
  }

  async getUserById(id: number) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  }
}

export default new UserService();