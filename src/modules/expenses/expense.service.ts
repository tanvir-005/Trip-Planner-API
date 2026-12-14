import expenseRepository from "./expense.repository";
import tripService from "../trips/trip.container";
import ExpenseFactory from "../../patterns/factories/expense.factory";
import AppError from "../../utils/app-error";
import type { ExpenseType } from "./expense.model";

interface CreateExpenseData {
  title: string;
  amount: number;
  type: ExpenseType;
  date: string;
  description?: string;
  details: Record<string, unknown>;
}

class ExpenseService {
  private validateExpenseDate(
    date: string,
    startDate: string,
    endDate: string
  ): void {
    if (date < startDate || date > endDate) {
      throw new AppError(
        "Expense date must be within the trip dates",
        400
      );
    }
  }

  async createExpense(
    tripId: number,
    userId: number,
    data: CreateExpenseData
  ) {
    const trip = await tripService.getTrip(tripId, userId);

    this.validateExpenseDate(
      data.date,
      trip.startDate,
      trip.endDate
    );

    const { type, ...expenseData } = data;

    const createdData = ExpenseFactory.create(type, {
      ...expenseData,
      tripId,
    });

    return expenseRepository.create(createdData);
  }

  async getExpenses(tripId: number, userId: number) {
    await tripService.getTrip(tripId, userId);

    return expenseRepository.findAllByTrip(tripId);
  }

  async getExpense(
    tripId: number,
    expenseId: number,
    userId: number
  ) {
    await tripService.getTrip(tripId, userId);

    const expense = await expenseRepository.findById(
      expenseId,
      tripId
    );

    if (!expense) {
      throw new AppError("Expense not found", 404);
    }

    return expense;
  }

  async updateExpense(
    tripId: number,
    expenseId: number,
    userId: number,
    data: {
      title?: string;
      amount?: number;
      date?: string;
      description?: string;
    }
  ) {
    const [trip, expense] = await Promise.all([
      tripService.getTrip(tripId, userId),
      this.getExpense(tripId, expenseId, userId),
    ]);

    if (data.date) {
      this.validateExpenseDate(
        data.date,
        trip.startDate,
        trip.endDate
      );
    }

    return expenseRepository.update(expense, data);
  }

  async deleteExpense(
    tripId: number,
    expenseId: number,
    userId: number
  ) {
    const expense = await this.getExpense(
      tripId,
      expenseId,
      userId
    );

    await expenseRepository.delete(expense);
  }
}

export default new ExpenseService();