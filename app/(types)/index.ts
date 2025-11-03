export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
}

export interface Budget {
  category: string;
  monthlyLimit: number;
}

export const categories = ["Food", "Transport", "Utilities", "Entertainment", "Other"];
