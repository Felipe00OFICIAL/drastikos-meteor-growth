import { describe, it as test } from "node:test";
import { strict as assert } from "node:assert";
import { BUDGET_OPTIONS, isValidBudget } from "../src/lib/qualification-budget";
import { SPECIALTY_ROTATION_MS, nextSpecialtyIndex } from "../src/lib/specialty-rotation";

describe("requested qualification and rotation rules", () => {
  test("specialties advance every five seconds", () => {
    assert.equal(SPECIALTY_ROTATION_MS, 5000);
  });
  test("all seven specialties cycle in order and repeat", () => {
    assert.deepEqual(Array.from({ length: 7 }, (_, i) => nextSpecialtyIndex(i, 7)),
      [1, 2, 3, 4, 5, 6, 0]);
  });
  test("budget accepts exactly the four requested ranges", () => {
    assert.deepEqual(BUDGET_OPTIONS, ["3 a 5 Mil", "5 a 8 Mil", "8 a 11 Mil", "Acima de 11 Mil"]);
    for (const option of BUDGET_OPTIONS) assert.equal(isValidBudget(option), true);
    assert.equal(isValidBudget(""), false);
    assert.equal(isValidBudget("1 a 3 Mil"), false);
  });
});