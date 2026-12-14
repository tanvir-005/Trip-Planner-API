
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getTrip: vi.fn(),
  findAllItineraries: vi.fn(),
  findAllExpenses: vi.fn(),
}));

vi.mock("../../../src/modules/trips/trip.container.js", () => ({
  default: { getTrip: mocks.getTrip },
}));

vi.mock("../../../src/modules/itinerary/itinerary.repository.js", () => ({
  default: { findAllByTrip: mocks.findAllItineraries },
}));

vi.mock("../../../src/modules/expenses/expense.repository.js", () => ({
  default: { findAllByTrip: mocks.findAllExpenses },
}));

import budgetService from "../../../src/modules/budget/budget.service.js";

describe("Budget Service", () => {
  beforeEach(() => {
    vi.resetAllMocks();

    mocks.getTrip.mockResolvedValue({
      id: 1,
      budget: "20000",
      startDate: "2026-12-20",
      endDate: "2026-12-24",
    });

    mocks.findAllItineraries.mockResolvedValue([
      { estimatedCost: "3000" },
      { estimatedCost: "1500" },
      { estimatedCost: "1500" },
    ]);

    mocks.findAllExpenses.mockResolvedValue([
      { amount: "3000" },
      { amount: "2000" },
    ]);
  });

  it("calculates a fixed budget summary", async () => {
    const result = await budgetService.getBudgetSummary(1, 1);

    expect(result).toEqual({
      strategy: "fixed",
      totalBudget: 20000,
      budgetAllocation: 20000,
      totalEstimatedExpense: 6000,
      totalActualExpense: 5000,
      remainingBudget: 15000,
      budgetUtilization: 25,
    });
  });

  it("calculates the per-person budget allocation", async () => {
    const result = await budgetService.getBudgetSummary(
      1,
      1,
      "per-person",
      3
    );

    expect(result.totalBudget).toBe(20000);
    expect(result.budgetAllocation).toBe(6666.67);

    // Remaining budget and utilization use the total trip budget.
    expect(result.remainingBudget).toBe(15000);
    expect(result.budgetUtilization).toBe(25);
  });

  it("calculates the daily budget allocation", async () => {
    const result = await budgetService.getBudgetSummary(
      1,
      1,
      "daily"
    );

    // December 20–24 inclusive = 5 days.
    expect(result.totalBudget).toBe(20000);
    expect(result.budgetAllocation).toBe(4000);
    expect(result.remainingBudget).toBe(15000);
    expect(result.budgetUtilization).toBe(25);
  });

  it("rejects zero people", async () => {
    await expect(
      budgetService.getBudgetSummary(1, 1, "per-person", 0)
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it("rejects negative people", async () => {
    await expect(
      budgetService.getBudgetSummary(1, 1, "per-person", -2)
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it("returns zero expense totals when no records exist", async () => {
    mocks.findAllItineraries.mockResolvedValue([]);
    mocks.findAllExpenses.mockResolvedValue([]);

    const result = await budgetService.getBudgetSummary(1, 1);

    expect(result.totalEstimatedExpense).toBe(0);
    expect(result.totalActualExpense).toBe(0);
    expect(result.remainingBudget).toBe(20000);
    expect(result.budgetUtilization).toBe(0);
  });

  it("propagates errors when the trip cannot be retrieved", async () => {
    mocks.getTrip.mockRejectedValue(new Error("Trip not found"));

    await expect(
      budgetService.getBudgetSummary(1, 1)
    ).rejects.toThrow("Trip not found");

    expect(mocks.findAllItineraries).not.toHaveBeenCalled();
    expect(mocks.findAllExpenses).not.toHaveBeenCalled();
  });
});
