import { render, screen, fireEvent } from '@testing-library/react';
import ExpenseList from '../../app/(components)/expense-list';

describe('ExpenseList', () => {
  const expenses = [
    { id: '1', amount: 10, category: 'Food', date: '2025-11-02' },
    { id: '2', amount: 20, category: 'Transport', date: '2025-11-03' },
  ];

  it('should render a list of expenses', () => {
    render(<ExpenseList expenses={expenses} onDelete={jest.fn()} />);
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Transport')).toBeInTheDocument();
  });

  it('should show an empty message when there are no expenses', () => {
    render(<ExpenseList expenses={[]} onDelete={jest.fn()} />);
    expect(screen.getByText('No expenses yet. Add your first one to get started!')).toBeInTheDocument();
  });

  it('should call onDelete when the delete button is clicked', () => {
    const mockDelete = jest.fn();
    render(<ExpenseList expenses={expenses} onDelete={mockDelete} />);
    fireEvent.click(screen.getAllByText('Delete')[0]);
    expect(mockDelete).toHaveBeenCalledWith('1');
  });
});
