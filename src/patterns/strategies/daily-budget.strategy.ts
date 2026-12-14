import type { BudgetInput, BudgetStrategy } from "./budget-strategy.interface.js";

export class DailyBudgetStrategy implements BudgetStrategy {
  calculate(input: BudgetInput): number {
    return input.budget / input.days;
  }
}