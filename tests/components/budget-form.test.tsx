import { render, screen, fireEvent } from '@testing-library/react';
import BudgetForm from '../../app/(components)/budget-form';
import { categories } from '../../app/(types)';

describe('BudgetForm', () => {
  const mockBudgets = [
    { category: 'Food', monthlyLimit: 100 },
    { category: 'Transport', monthlyLimit: 50 },
  ];

  it('should render the form with current budgets', () => {
    render(<BudgetForm budgets={mockBudgets} onSetBudget={jest.fn()} />);
    expect(screen.getByText('Set Monthly Budgets')).toBeInTheDocument();
    expect(screen.getByText('Food: $100.00')).toBeInTheDocument();
    expect(screen.getByText('Transport: $50.00')).toBeInTheDocument();
  });

  it('should call onSetBudget with the correct data on submit', () => {
    const mockSetBudget = jest.fn();
    render(<BudgetForm budgets={mockBudgets} onSetBudget={mockSetBudget} />);

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'Utilities' } });
    fireEvent.change(screen.getByPlaceholderText('Monthly Limit'), { target: { value: '75' } });
    fireEvent.click(screen.getByText('Set Budget'));

    expect(mockSetBudget).toHaveBeenCalledWith('Utilities', 75);
  });

  it('should show an error message for invalid monthly limit', () => {
    const mockSetBudget = jest.fn();
    render(<BudgetForm budgets={mockBudgets} onSetBudget={mockSetBudget} />);

    fireEvent.change(screen.getByPlaceholderText('Monthly Limit'), { target: { value: '-10' } });
    fireEvent.click(screen.getByText('Set Budget'));

    expect(screen.getByText('Please enter a valid non-negative number for the monthly limit.')).toBeInTheDocument();
    expect(mockSetBudget).not.toHaveBeenCalled();
  });
});
