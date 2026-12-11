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
        const { password, ...userData } = user.toJSON();
        res.status(201).json({
            message: "User created successfully",
            data: userData,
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

      const { password, ...userData } = user.toJSON();

      res.status(200).json({
        data: userData,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();