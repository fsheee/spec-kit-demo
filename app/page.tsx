'use client';

import ExpenseForm from './(components)/expense-form';
import ExpenseList from './(components)/expense-list';
import TotalDisplay from './(components)/total-display';
import BudgetForm from './(components)/budget-form';
import BudgetSummary from './(components)/budget-summary';
import useExpenses from './(hooks)/use-expenses';

export default function Home() {
  const { expenses, addExpense, deleteExpense, totalExpenses, budgets, setBudget, spendingByCategory } = useExpenses();

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-24">
      <h1 className="text-4xl font-bold">Expense Tracker</h1>
      <div className="w-full max-w-2xl flex flex-col gap-8">
        <BudgetForm budgets={budgets} onSetBudget={setBudget} />
        <BudgetSummary budgets={budgets} spendingByCategory={spendingByCategory} />
        <ExpenseForm onAddExpense={addExpense} />
        <TotalDisplay total={totalExpenses} />
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      </div>
    </main>
  );
}
