import Expense from "./expense.model";

class ExpenseRepository {
  async create(data: {
    title: string;
    amount: number;
    type: "ACCOMMODATION" | "TRANSPORT" | "FOOD" | "ACTIVITY";
    date: string;
    description?: string;
    details: Record<string, unknown>;
    tripId: number;
  }): Promise<Expense> {
    return Expense.create(data);
  }

  async findAllByTrip(tripId: number): Promise<Expense[]> {
    return Expense.findAll({
      where: { tripId },
      order: [["date", "DESC"]],
    });
  }

  async findById(id: number, tripId: number): Promise<Expense | null> {
    return Expense.findOne({
      where: { id, tripId },
    });
  }

  async update(
    expense: Expense,
    data: {
      title?: string;
      amount?: number;
      date?: string;
      description?: string;
    }
  ): Promise<Expense> {
    return expense.update(data);
  }

  async delete(expense: Expense): Promise<void> {
    await expense.destroy();
  }
}

export default new ExpenseRepository();