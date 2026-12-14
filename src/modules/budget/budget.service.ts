import AppError from "../../utils/app-error.js";

import tripService from "../trips/trip.container.js";
import itineraryRepository from "../itinerary/itinerary.repository.js";
import expenseRepository from "../expenses/expense.repository.js";

import type { TripService } from "../trips/trip.service.js";
import type { ItineraryRepository } from "../itinerary/itinerary.repository.interface.js";
import type { ExpenseRepository } from "../expenses/expense.repository.interface.js";

import { FixedBudgetStrategy } from "../../patterns/strategies/fixed-budget.strategy.js";
import { PerPersonBudgetStrategy } from "../../patterns/strategies/per-person-budget.strategy.js";
import { DailyBudgetStrategy } from "../../patterns/strategies/daily-budget.strategy.js";

type BudgetStrategyType = "fixed" | "per-person" | "daily";

export class BudgetService {
  constructor(
    private readonly trips: Pick<TripService, "getTrip">,
    private readonly itineraries: ItineraryRepository,
    private readonly expenses: ExpenseRepository
  ) {}

  async getBudgetSummary(
    tripId: number,
    userId: number,
    strategyType: BudgetStrategyType = "fixed",
    people = 1
  ) {
    const trip = await this.trips.getTrip(tripId, userId);

    if (!Number.isInteger(people) || people < 1) {
      throw new AppError("People must be a positive integer", 400);
    }

    const start = new Date(`${trip.startDate}T00:00:00Z`);
    const end = new Date(`${trip.endDate}T00:00:00Z`);

    const days =
      Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;

    const strategies = {
      fixed: new FixedBudgetStrategy(),
      "per-person": new PerPersonBudgetStrategy(),
      daily: new DailyBudgetStrategy(),
    };

    const strategy = strategies[strategyType];

    if (!strategy) {
      throw new AppError("Invalid budget strategy", 400);
    }

    const totalBudget = Number(trip.budget);

    const budgetAllocation = Number(
      strategy.calculate({
        budget: totalBudget,
        people,
        days,
      }).toFixed(2)
    );

    const itineraries = await this.itineraries.findAllByTrip(tripId);
    const expenses = await this.expenses.findAllByTrip(tripId);

    const totalEstimatedExpense = itineraries.reduce(
      (sum, item) => sum + Number(item.estimatedCost),
      0
    );

    const totalActualExpense = expenses.reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

    const remainingBudget = totalBudget - totalActualExpense;

    const budgetUtilization =
      totalBudget > 0
        ? (totalActualExpense / totalBudget) * 100
        : 0;

    return {
      strategy: strategyType,
      totalBudget,
      budgetAllocation,
      totalEstimatedExpense,
      totalActualExpense,
      remainingBudget,
      budgetUtilization: Number(budgetUtilization.toFixed(2)),
    };
  }
}

export default new BudgetService(
  tripService,
  itineraryRepository,
  expenseRepository
);
