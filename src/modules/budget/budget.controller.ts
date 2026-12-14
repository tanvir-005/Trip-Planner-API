import type { Request, Response, NextFunction } from "express";
import budgetService from "./budget.service.js";
import AppError from "../../utils/app-error.js";

class BudgetController {
  getSummary = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const tripId = Number(req.params.tripId);
      const strategy = String(req.query.strategy ?? "fixed");
      const people = Number(req.query.people ?? 1);

      if (!Number.isInteger(tripId) || tripId < 1) {
        throw new AppError("Invalid trip ID", 400);
      }

      if (!["fixed", "per-person", "daily"].includes(strategy)) {
        throw new AppError("Invalid budget strategy", 400);
      }

      const summary = await budgetService.getBudgetSummary(
        tripId,
        req.userId!,
        strategy as "fixed" | "per-person" | "daily",
        people
      );

      res.status(200).json(summary);
    } catch (error) {
      next(error);
    }
  };
}

export default new BudgetController();