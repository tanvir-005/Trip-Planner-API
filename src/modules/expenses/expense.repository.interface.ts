
import type { ExpenseType } from "./expense.model";

export interface ExpenseEntity {
  id: number;
  title: string;
  amount: string;
  type: ExpenseType;
  date: string;
  description: string | null;
  details: Record<string, unknown>;
  tripId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateExpenseData {
  title: string;
  amount: number;
  type: ExpenseType;
  date: string;
  description?: string;
  details: Record<string, unknown>;
  tripId: number;
}

export interface UpdateExpenseData {
  title?: string;
  amount?: number;
  date?: string;
  description?: string;
}

export interface ExpenseRepository {
  create(data: CreateExpenseData): Promise<ExpenseEntity>;

  findAllByTrip(tripId: number): Promise<ExpenseEntity[]>;

  findById(
    id: number,
    tripId: number
  ): Promise<ExpenseEntity | null>;

  update(
    id: number,
    tripId: number,
    data: UpdateExpenseData
  ): Promise<ExpenseEntity | null>;

  delete(id: number, tripId: number): Promise<boolean>;
}
