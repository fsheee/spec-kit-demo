'use client';

import { Expense } from '../(types)';
import ExpenseItem from './expense-item';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-xl font-semibold">Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet. Add your first one to get started!</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default ExpenseList;
