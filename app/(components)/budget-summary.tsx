'use client';

import { Budget } from '../(types)';

interface BudgetSummaryProps {
  budgets: Budget[];
  spendingByCategory: { [category: string]: number };
}

const BudgetSummary: React.FC<BudgetSummaryProps> = ({ budgets, spendingByCategory }) => {
  return (
    <div className="flex flex-col gap-4 p-4 border rounded-lg">
      <h2 className="text-xl font-semibold">Budget Summary</h2>
      {budgets.length === 0 ? (
        <p>No budgets set yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {budgets.map((budget) => {
            const spent = spendingByCategory[budget.category] || 0;
            const remaining = budget.monthlyLimit - spent;
            const percentageSpent = (spent / budget.monthlyLimit) * 100;

            let alertClass = '';
            if (percentageSpent >= 100) {
              alertClass = 'bg-red-100 text-red-800'; // Exceeded budget
            } else if (percentageSpent >= 80) {
              alertClass = 'bg-yellow-100 text-yellow-800'; // Approaching budget
            }

            return (
              <div key={budget.category} className={`p-3 rounded-lg ${alertClass}`}>
                <h3 className="font-semibold">{budget.category}</h3>
                <p>Limit: ${budget.monthlyLimit.toFixed(2)}</p>
                <p>Spent: ${spent.toFixed(2)}</p>
                <p>Remaining: ${remaining.toFixed(2)}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BudgetSummary;
