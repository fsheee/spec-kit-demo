import { renderHook, act } from '@testing-library/react';
import useExpenses from '../../app/(hooks)/use-expenses';
import { categories } from '../../app/(types)';

// Mock LocalStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    }
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('useExpenses', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('should initialize with expenses from localStorage', () => {
    const initialExpenses = [{ id: '1', amount: 10, category: 'Food', date: '2025-11-02' }];
    window.localStorage.setItem('expenses', JSON.stringify(initialExpenses));
    const { result } = renderHook(() => useExpenses());
    expect(result.current.expenses).toEqual(initialExpenses);
  });

  it('should add an expense', () => {
    const { result } = renderHook(() => useExpenses());
    const newExpense = { amount: 20, category: 'Transport', date: '2025-11-03' };

    act(() => {
      result.current.addExpense(newExpense);
    });

    expect(result.current.expenses.length).toBe(1);
    expect(result.current.expenses[0].amount).toBe(20);
  });

  it('should delete an expense', () => {
    const initialExpenses = [{ id: '1', amount: 10, category: 'Food', date: '2025-11-02' }];
    window.localStorage.setItem('expenses', JSON.stringify(initialExpenses));
    const { result } = renderHook(() => useExpenses());

    act(() => {
      result.current.deleteExpense('1');
    });

    expect(result.current.expenses.length).toBe(0);
  });

  it('should calculate the total expenses', () => {
    const { result } = renderHook(() => useExpenses());
    const expense1 = { amount: 15, category: 'Food', date: '2025-11-02' };
    const expense2 = { amount: 25, category: 'Transport', date: '2025-11-03' };

    act(() => {
      result.current.addExpense(expense1);
    });
    act(() => {
      result.current.addExpense(expense2);
    });

    expect(result.current.totalExpenses).toBe(40);
  });

  it('should initialize budgets with default categories if none in localStorage', () => {
    const { result } = renderHook(() => useExpenses());
    expect(result.current.budgets.length).toBe(categories.length);
    expect(result.current.budgets.every(b => b.monthlyLimit === 0)).toBe(true);
  });

  it('should load budgets from localStorage', () => {
    const initialBudgets = [{ category: 'Food', monthlyLimit: 100 }];
    window.localStorage.setItem('budgets', JSON.stringify(initialBudgets));
    const { result } = renderHook(() => useExpenses());
    expect(result.current.budgets).toEqual(initialBudgets);
  });

  it('should set a budget for a category', () => {
    const { result } = renderHook(() => useExpenses());
    act(() => {
      result.current.setBudget('Food', 150);
    });
    expect(result.current.getBudget('Food')?.monthlyLimit).toBe(150);
  });

  it('should update an existing budget', () => {
    const initialBudgets = [{ category: 'Food', monthlyLimit: 100 }];
    window.localStorage.setItem('budgets', JSON.stringify(initialBudgets));
    const { result } = renderHook(() => useExpenses());
    act(() => {
      result.current.setBudget('Food', 200);
    });
    expect(result.current.getBudget('Food')?.monthlyLimit).toBe(200);
  });

  it('should calculate spending by category', () => {
    const { result } = renderHook(() => useExpenses());
    const expense1 = { amount: 10, category: 'Food', date: '2025-11-02' };
    const expense2 = { amount: 20, category: 'Transport', date: '2025-11-02' };
    const expense3 = { amount: 5, category: 'Food', date: '2025-11-03' };

    act(() => {
      result.current.addExpense(expense1);
      result.current.addExpense(expense2);
      result.current.addExpense(expense3);
    });

    expect(result.current.spendingByCategory).toEqual({
      Food: 15,
      Transport: 20,
    });
  });
});
