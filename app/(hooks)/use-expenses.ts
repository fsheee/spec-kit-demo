import { useState, useEffect } from 'react';
import { Expense, Budget, categories } from '../(types)';

interface SpendingByCategory {
  [category: string]: number;
}

const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);

  // Load expenses from localStorage
  useEffect(() => {
    try {
      const storedExpenses = localStorage.getItem('expenses');
      if (storedExpenses) {
        setExpenses(JSON.parse(storedExpenses));
      }
    } catch (error) {
      console.error('Failed to load expenses from localStorage', error);
    }
  }, []);

  // Save expenses to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    } catch (error) {
      console.error('Failed to save expenses to localStorage', error);
    }
  }, [expenses]);

  // Load budgets from localStorage
  useEffect(() => {
    try {
      const storedBudgets = localStorage.getItem('budgets');
      if (storedBudgets) {
        setBudgets(JSON.parse(storedBudgets));
      } else {
        // Initialize budgets if none exist
        setBudgets(categories.map(category => ({ category, monthlyLimit: 0 })));
      }
    } catch (error) {
      console.error('Failed to load budgets from localStorage', error);
    }
  }, []);

  // Save budgets to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('budgets', JSON.stringify(budgets));
    } catch (error) {
      console.error('Failed to save budgets to localStorage', error);
    }
  }, [budgets]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense = { ...expense, id: Date.now().toString() };
    setExpenses([...expenses, newExpense]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const setBudget = (category: string, monthlyLimit: number) => {
    setBudgets(prevBudgets => {
      const existingBudgetIndex = prevBudgets.findIndex(b => b.category === category);
      if (existingBudgetIndex > -1) {
        const updatedBudgets = [...prevBudgets];
        updatedBudgets[existingBudgetIndex] = { ...updatedBudgets[existingBudgetIndex], monthlyLimit };
        return updatedBudgets;
      } else {
        return [...prevBudgets, { category, monthlyLimit }];
      }
    });
  };

  const getBudget = (category: string): Budget | undefined => {
    return budgets.find(b => b.category === category);
  };

  const spendingByCategory = expenses.reduce((acc: SpendingByCategory, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const totalExpenses = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  return { expenses, addExpense, deleteExpense, totalExpenses, budgets, setBudget, getBudget, spendingByCategory };
};

export default useExpenses;
