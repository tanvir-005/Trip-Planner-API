import {
  CreationAttributes,
  InferAttributes,
} from "sequelize";

import Expense from "./expense.model";

import {
  ExpenseEntity,
  ExpenseRepository as ExpenseRepositoryInterface,
  CreateExpenseData,
  UpdateExpenseData,
} from "./expense.repository.interface";

class ExpenseRepository implements ExpenseRepositoryInterface {
  private toEntity(expense: Expense): ExpenseEntity {
    return expense.get({ plain: true }) as ExpenseEntity;
  }

  async create(data: CreateExpenseData): Promise<ExpenseEntity> {
    const expense = await Expense.create(
      data as unknown as CreationAttributes<Expense>
    );

    return this.toEntity(expense);
  }

  async findAllByTrip(tripId: number): Promise<ExpenseEntity[]> {
    const expenses = await Expense.findAll({
      where: { tripId },
      order: [["date", "DESC"]],
    });

    return expenses.map((expense) => this.toEntity(expense));
  }

  async findById(
    id: number,
    tripId: number
  ): Promise<ExpenseEntity | null> {
    const expense = await Expense.findOne({
      where: { id, tripId },
    });

    return expense ? this.toEntity(expense) : null;
  }

  async update(
    id: number,
    tripId: number,
    data: UpdateExpenseData
  ): Promise<ExpenseEntity | null> {
    const expense = await Expense.findOne({
      where: { id, tripId },
    });

    if (!expense) {
      return null;
    }

    await expense.update(
      data as unknown as Partial<InferAttributes<Expense>>
    );

    return this.toEntity(expense);
  }

  async delete(id: number, tripId: number): Promise<boolean> {
    const deletedCount = await Expense.destroy({
      where: { id, tripId },
    });

    return deletedCount > 0;
  }
}

export default new ExpenseRepository();
