export const BUDGET_OPTIONS = [
  "3 a 5 Mil",
  "5 a 8 Mil",
  "8 a 11 Mil",
  "Acima de 11 Mil",
] as const;

export const isValidBudget = (value: string) =>
  BUDGET_OPTIONS.some((option) => option === value);