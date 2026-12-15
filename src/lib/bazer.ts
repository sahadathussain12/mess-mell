import { api } from "./api";
import { Expense } from "../types";
export const getExpenses = (messId: string): Promise<Expense[]> => api(`/expenses?messId=${messId}`);
export const addExpense = (messId: string, date: string, amount: number, description: string) =>
  api("/expenses", { method: "POST", body: JSON.stringify({ messId, date, amount, description }) });
export const updateExpense = (messId: string, id: string, data: Partial<Expense>) =>
  api(`/expenses/${id}`, { method: "PUT", body: JSON.stringify({ messId, ...data }) });
export const deleteExpense = (messId: string, id: string) =>
  api(`/expenses/${id}?messId=${messId}`, { method: "DELETE" });
