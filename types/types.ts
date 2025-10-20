// types.ts
export interface Expense {
  id: string;
  description: string;
  amount: number;
  payer: string;
  photo: string;
}

export interface ExpensesContextType {
  expenses: Expense[];
  addExpense: (expense: Expense) => void;
}
