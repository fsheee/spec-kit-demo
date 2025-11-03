'use client';

import { Expense } from '../(types)';

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

const ExpenseItem: React.FC<ExpenseItemProps> = ({ expense, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div>
        <p className="font-semibold">{expense.category}</p>
        <p className="text-sm text-gray-500">{expense.date}</p>
      </div>
      <div className="flex items-center gap-4">
        <p>${expense.amount.toFixed(2)}</p>
        <button onClick={() => onDelete(expense.id)} className="px-2 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;
