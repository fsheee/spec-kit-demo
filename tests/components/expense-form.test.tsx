import { render, screen, fireEvent } from '@testing-library/react';
import ExpenseForm from '../../app/(components)/expense-form';

describe('ExpenseForm', () => {
  it('should call onAddExpense with the correct data on submit', () => {
    const mockAddExpense = jest.fn();
    render(<ExpenseForm onAddExpense={mockAddExpense} />);

    fireEvent.change(screen.getByPlaceholderText('Amount'), { target: { value: '50' } });
    fireEvent.click(screen.getByText('Add Expense'));

    expect(mockAddExpense).toHaveBeenCalledWith({
      amount: 50,
      category: 'Food',
      date: expect.any(String),
    });
  });

  it('should show an error message for invalid amount', () => {
    const mockAddExpense = jest.fn();
    render(<ExpenseForm onAddExpense={mockAddExpense} />);

    fireEvent.change(screen.getByPlaceholderText('Amount'), { target: { value: '-10' } });
    fireEvent.click(screen.getByText('Add Expense'));

    expect(screen.getByText('Please enter a valid positive number for the amount.')).toBeInTheDocument();
    expect(mockAddExpense).not.toHaveBeenCalled();
  });
});
