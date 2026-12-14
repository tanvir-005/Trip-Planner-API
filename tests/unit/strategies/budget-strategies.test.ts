import { describe, it, expect } from "vitest";

import { FixedBudgetStrategy } from "../../../src/patterns/strategies/fixed-budget.strategy.js";
import { PerPersonBudgetStrategy } from "../../../src/patterns/strategies/per-person-budget.strategy.js";
import { DailyBudgetStrategy } from "../../../src/patterns/strategies/daily-budget.strategy.js";

describe("Budget Strategies", () => {
  const input = {
    budget: 2000,
    people: 3,
    days: 5,
  };

  it("calculates a fixed budget allocation", () => {
    const strategy = new FixedBudgetStrategy();

    expect(strategy.calculate(input)).toBe(2000);
  });

  it("calculates a per-person budget allocation", () => {
    const strategy = new PerPersonBudgetStrategy();

    expect(strategy.calculate(input)).toBeCloseTo(2000 / 3, 2);
  });

  it("calculates a daily budget allocation", () => {
    const strategy = new DailyBudgetStrategy();

    expect(strategy.calculate(input)).toBe(400);
  });
});