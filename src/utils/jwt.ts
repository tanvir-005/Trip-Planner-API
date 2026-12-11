import jwt from "jsonwebtoken";
import { env } from "../config/environment";

export const generateToken = (userId: number): string => {
  return jwt.sign(
    { userId },
    env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

export const verifyToken = (token: string): { userId: number } => {
  return jwt.verify(token, env.JWT_SECRET) as { userId: number };
};