
import type { Request, Response, NextFunction } from "express";
import budgetService from "./budget.service.js";

class BudgetController {
  getSummary = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const tripId = Number(req.params.tripId);
      const strategy = String(req.query.strategy ?? "fixed") as
        | "fixed"
        | "per-person"
        | "daily";
      const people = Number(req.query.people ?? 1);

      const summary = await budgetService.getBudgetSummary(
        tripId,
        req.userId!,
        strategy,
        people
      );

      res.status(200).json(summary);
    } catch (error) {
      next(error);
    }
  };
}

export default new BudgetController();
