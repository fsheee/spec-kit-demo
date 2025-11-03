'use client';

import { useState } from 'react';
import { categories } from '../(types)';

interface ExpenseFormProps {
  onAddExpense: (expense: { amount: number; category: string; date: string }) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid positive number for the amount.');
      return;
    }
    setError('');
    onAddExpense({ amount: numAmount, category, date });
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 border rounded-lg">
      <h2 className="text-xl font-semibold">Add New Expense</h2>
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
        className="p-2 border rounded"
        required
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 border rounded"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="p-2 border rounded"
        required
      />
      <button type="submit" className="p-2 text-white bg-blue-500 rounded hover:bg-blue-600">
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
