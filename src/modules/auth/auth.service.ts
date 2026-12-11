import bcrypt from "bcryptjs";
import userRepository from "../users/user.repository";
import AppError from "../../utils/app-error";
import { generateToken } from "../../utils/jwt";

class AuthService {
  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);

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

    const { password: _, ...userData } = user.toJSON();

    return {
      user: userData,
      token,
    };
  }
}

export default new AuthService();