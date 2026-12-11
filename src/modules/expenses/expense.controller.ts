import { Request, Response, NextFunction } from "express";
import expenseService from "./expense.service";

class ExpenseController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const expense = await expenseService.createExpense(
        Number(req.params.tripId),
        req.userId!,
        req.body
      );

      res.status(201).json({ data: expense });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const expenses = await expenseService.getExpenses(
        Number(req.params.tripId),
        req.userId!
      );

      res.status(200).json({ data: expenses });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const expense = await expenseService.getExpense(
        Number(req.params.tripId),
        Number(req.params.expenseId),
        req.userId!
      );

      res.status(200).json({ data: expense });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const expense = await expenseService.updateExpense(
        Number(req.params.tripId),
        Number(req.params.expenseId),
        req.userId!,
        req.body
      );

      res.status(200).json({ data: expense });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await expenseService.deleteExpense(
        Number(req.params.tripId),
        Number(req.params.expenseId),
        req.userId!
      );

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new ExpenseController();