import type { BudgetInput, BudgetStrategy } from "./budget-strategy.interface.js";

export class PerPersonBudgetStrategy implements BudgetStrategy {
  calculate(input: BudgetInput): number {
    return input.budget * input.people;
  }
}