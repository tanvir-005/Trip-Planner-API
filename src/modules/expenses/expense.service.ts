import expenseRepository from "./expense.repository";

import {
  ExpenseRepository,
  CreateExpenseData,
  UpdateExpenseData,
} from "./expense.repository.interface";

import tripService from "../trips/trip.container";
import ExpenseFactory from "../../patterns/factories/expense.factory";
import AppError from "../../utils/app-error";

import type { ExpenseType } from "./expense.model";

interface CreateExpenseInput {
  title: string;
  amount: number;
  type: ExpenseType;
  date: string;
  description?: string;
  details: Record<string, unknown>;
}

export class ExpenseService {
  constructor(
    private readonly repository: ExpenseRepository
  ) {}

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
    data: CreateExpenseInput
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

    return this.repository.create(createdData);
  }

  async getExpenses(tripId: number, userId: number) {
    await tripService.getTrip(tripId, userId);

    return this.repository.findAllByTrip(tripId);
  }

  async getExpense(
    tripId: number,
    expenseId: number,
    userId: number
  ) {
    await tripService.getTrip(tripId, userId);

    const expense = await this.repository.findById(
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
    data: UpdateExpenseData
  ) {
    const [trip] = await Promise.all([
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

    const updatedExpense = await this.repository.update(
      expenseId,
      tripId,
      data
    );

    if (!updatedExpense) {
      throw new AppError("Expense not found", 404);
    }

    return updatedExpense;
  }

  async deleteExpense(
    tripId: number,
    expenseId: number,
    userId: number
  ) {
    await this.getExpense(tripId, expenseId, userId);

    const deleted = await this.repository.delete(
      expenseId,
      tripId
    );

    if (!deleted) {
      throw new AppError("Expense not found", 404);
    }
  }
}

export default new ExpenseService(expenseRepository);
