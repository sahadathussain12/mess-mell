export interface User { id: string; name: string; email: string; }
export interface Mess { _id: string; name: string; joinCode: string; managerId: string; managerName?: string; isManager: boolean; }
export interface Member { _id: string; messId: string; userId?: string; name: string; deposit: number; role?: string; }
export interface MealEntry { _id: string; messId: string; memberId: string; date: string; meals: number; }
export interface Expense { _id: string; messId: string; date: string; amount: number; description: string; }
