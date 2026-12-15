import { api } from "./api";
import { MealEntry } from "../types";
export const getMeals = (messId: string): Promise<MealEntry[]> => api(`/meals?messId=${messId}`);
export const addMeal = (messId: string, memberId: string, date: string, meals: number) =>
  api("/meals", { method: "POST", body: JSON.stringify({ messId, memberId, date, meals }) });
export const updateMeal = (messId: string, id: string, data: Partial<MealEntry>) =>
  api(`/meals/${id}`, { method: "PUT", body: JSON.stringify({ messId, ...data }) });
export const deleteMeal = (messId: string, id: string) =>
  api(`/meals/${id}?messId=${messId}`, { method: "DELETE" });
