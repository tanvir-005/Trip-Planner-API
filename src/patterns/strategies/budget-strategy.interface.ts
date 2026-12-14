export interface BudgetInput {
  budget: number;
  people: number;
  days: number;
}

export interface BudgetStrategy {
  calculate(input: BudgetInput): number;
}