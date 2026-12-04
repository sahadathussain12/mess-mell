import { Expense, MealEntry, Member } from "../types";


export function calculateMealRate(meals: MealEntry[], expenses: Expense[]): number {
  const totalMeals = meals.reduce((sum, m) => sum + m.meals, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  if (totalMeals === 0) return 0;
  return totalExpense / totalMeals;
}

export interface MemberSummary {
  member: Member;
  totalMeals: number;
  totalCost: number;
  balance: number; // + মানে পাবে, - মানে দেবে
}

export function calculateSummary(
  members: Member[],
  meals: MealEntry[],
  expenses: Expense[]
): MemberSummary[] {
  const rate = calculateMealRate(meals, expenses);

  return members.map((member) => {
    const totalMeals = meals
      .filter((m) => m.memberId === member.id)
      .reduce((sum, m) => sum + m.meals, 0);
    const totalCost = totalMeals * rate;
    const balance = member.deposit - totalCost;
    return { member, totalMeals, totalCost, balance };
  });
}