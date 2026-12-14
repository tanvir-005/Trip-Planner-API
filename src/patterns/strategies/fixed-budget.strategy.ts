import type { BudgetInput, BudgetStrategy } from "./budget-strategy.interface.js";

export class FixedBudgetStrategy implements BudgetStrategy {
  calculate(input: BudgetInput): number {
    return input.budget;
  }
}