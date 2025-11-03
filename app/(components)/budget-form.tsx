'use client';

import { useState } from 'react';
import { categories, Budget } from '../(types)';

interface BudgetFormProps {
  budgets: Budget[];
  onSetBudget: (category: string, monthlyLimit: number) => void;
}

const BudgetForm: React.FC<BudgetFormProps> = ({ budgets, onSetBudget }) => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [monthlyLimit, setMonthlyLimit] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numMonthlyLimit = parseFloat(monthlyLimit);
    if (isNaN(numMonthlyLimit) || numMonthlyLimit < 0) {
      setError('Please enter a valid non-negative number for the monthly limit.');
      return;
    }
    setError('');
    onSetBudget(selectedCategory, numMonthlyLimit);
    setMonthlyLimit('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 border rounded-lg">
      <h2 className="text-xl font-semibold">Set Monthly Budgets</h2>
      {error && <p className="text-red-500">{error}</p>}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="p-2 border rounded"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <input
        type="number"
        value={monthlyLimit}
        onChange={(e) => setMonthlyLimit(e.target.value)}
        placeholder="Monthly Limit"
        className="p-2 border rounded"
        required
      />
      <button type="submit" className="p-2 text-white bg-green-500 rounded hover:bg-green-600">
        Set Budget
      </button>
      <div className="mt-4">
        <h3 className="font-semibold">Current Budgets:</h3>
        <ul>
          {budgets.map((budget) => (
            <li key={budget.category}>
              {budget.category}: ${budget.monthlyLimit.toFixed(2)}
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
};

export default BudgetForm;
