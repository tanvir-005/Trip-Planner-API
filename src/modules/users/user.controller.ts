import { Request, Response, NextFunction } from "express";
import userService from "./user.service";

class UserController {
  async createUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await userService.createUser(req.body);

      res.status(201).json({
        message: "User created successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCurrentUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await userService.getUserById(req.userId!);

      res.status(200).json({
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCurrentUser(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const user = await userService.updateUser(
        req.userId!,
        req.body
      );

      res.status(200).json({
        message: "Profile updated successfully",
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();