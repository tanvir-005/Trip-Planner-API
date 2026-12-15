
import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import AppError from "../utils/app-error";

type ValidationTarget = "body" | "params" | "query";

const validate = (
  schema: ZodType,
  target: ValidationTarget = "body"
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      next(new AppError("Validation failed", 400));
      return;
    }

    if (target === "body") {
      req.body = result.data;
    } else if (target === "params") {
      req.params = result.data;
    } else {
      Object.defineProperty(req, "query", {
        value: result.data,
        writable: true,
        configurable: true,
      });
    }

    next();
  };
};

export default validate;
