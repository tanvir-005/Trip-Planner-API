import type { ExpenseType } from "../../modules/expenses/expense.model";

interface ExpenseData {
  title: string;
  amount: number;
  date: string;
  description?: string;
  details: Record<string, unknown>;
  tripId: number;
}

interface ExpenseCreator {
  create(data: ExpenseData): ExpenseData & { type: ExpenseType };
}

class AccommodationExpense implements ExpenseCreator {
  create(data: ExpenseData) {
    return { ...data, type: "ACCOMMODATION" as const };
  }
}

class TransportExpense implements ExpenseCreator {
  create(data: ExpenseData) {
    return { ...data, type: "TRANSPORT" as const };
  }
}

class FoodExpense implements ExpenseCreator {
  create(data: ExpenseData) {
    return { ...data, type: "FOOD" as const };
  }
}

class ActivityExpense implements ExpenseCreator {
  create(data: ExpenseData) {
    return { ...data, type: "ACTIVITY" as const };
  }
}

class ExpenseFactory {
  static create(type: ExpenseType, data: ExpenseData) {
    let creator: ExpenseCreator;

    switch (type) {
      case "ACCOMMODATION":
        creator = new AccommodationExpense();
        break;

      case "TRANSPORT":
        creator = new TransportExpense();
        break;

      case "FOOD":
        creator = new FoodExpense();
        break;

      case "ACTIVITY":
        creator = new ActivityExpense();
        break;
      default:
        throw new Error(`Unsupported expense type: ${type}`);
    }

    return creator.create(data);
  }
}

export default ExpenseFactory;