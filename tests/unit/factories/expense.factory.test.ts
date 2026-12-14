import { describe, expect, it } from "vitest";
import ExpenseFactory from "../../../src/patterns/factories/expense.factory.js";

describe("Expense Factory", () => {
  const data = {
    title: "Test expense",
    amount: 1000,
    date: "2026-12-20",
    tripId: 1,
    details: {},
  };

  it("creates an accommodation expense", () => {
    expect(
      ExpenseFactory.create("ACCOMMODATION", data).type
    ).toBe("ACCOMMODATION");
  });

  it("creates a transport expense", () => {
    expect(
      ExpenseFactory.create("TRANSPORT", data).type
    ).toBe("TRANSPORT");
  });

  it("creates a food expense", () => {
    expect(
      ExpenseFactory.create("FOOD", data).type
    ).toBe("FOOD");
  });

  it("creates an activity expense", () => {
    expect(
      ExpenseFactory.create("ACTIVITY", data).type
    ).toBe("ACTIVITY");
  });
});