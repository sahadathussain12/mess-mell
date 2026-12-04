export interface Member {
  id: string;
  name: string;
  deposit: number;
}

export interface MealEntry {
  memberId: string;
  date: string;
  meals: number;
}

export interface Expense {
  id: string;
  date: string;
  amount: number;
  description: string;
}