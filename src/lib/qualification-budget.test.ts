import { describe, expect, test } from "bun:test";
import { BUDGET_OPTIONS, isValidBudget } from "./qualification-budget";
import { SPECIALTY_ROTATION_MS, nextSpecialtyIndex } from "./specialty-rotation";

describe("requested qualification and rotation rules", () => {
  test("specialties advance every five seconds", () => {
    expect(SPECIALTY_ROTATION_MS).toBe(5000);
  });
  test("all seven specialties cycle in order and repeat", () => {
    expect(Array.from({ length: 7 }, (_, i) => nextSpecialtyIndex(i, 7)))
      .toEqual([1, 2, 3, 4, 5, 6, 0]);
  });
  test("budget accepts exactly the four requested ranges", () => {
    expect(BUDGET_OPTIONS).toEqual(["3 a 5 Mil", "5 a 8 Mil", "8 a 11 Mil", "Acima de 11 Mil"]);
    for (const option of BUDGET_OPTIONS) expect(isValidBudget(option)).toBe(true);
    expect(isValidBudget("")).toBe(false);
    expect(isValidBudget("1 a 3 Mil")).toBe(false);
  });
});