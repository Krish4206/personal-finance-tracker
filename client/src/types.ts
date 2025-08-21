export interface Transaction {
  id?: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
}

export interface Summary {
  month: string;
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  breakdown: Record<string, number>;
}
