import { render, screen } from '@testing-library/react';
import BudgetSummary from '../../app/(components)/budget-summary';
import { Budget } from '../../app/(types)';

describe('BudgetSummary', () => {
  const mockBudgets: Budget[] = [
    { category: 'Food', monthlyLimit: 100 },
    { category: 'Transport', monthlyLimit: 50 },
  ];

  it('should render budget summary with spending', () => {
    const spending = { Food: 70, Transport: 60 };
    render(<BudgetSummary budgets={mockBudgets} spendingByCategory={spending} />);

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Limit: $100.00')).toBeInTheDocument();
    expect(screen.getByText('Spent: $70.00')).toBeInTheDocument();
    expect(screen.getByText('Remaining: $30.00')).toBeInTheDocument();

    expect(screen.getByText('Transport')).toBeInTheDocument();
    expect(screen.getByText('Limit: $50.00')).toBeInTheDocument();
    expect(screen.getByText('Spent: $60.00')).toBeInTheDocument();
    expect(screen.getByText('Remaining: $-10.00')).toBeInTheDocument();
  });

  it('should show empty message if no budgets are set', () => {
    render(<BudgetSummary budgets={[]} spendingByCategory={{}} />);
    expect(screen.getByText('No budgets set yet.')).toBeInTheDocument();
  });

  it('should highlight approaching budget (80%)', () => {
    const spending = { Food: 80 };
    render(<BudgetSummary budgets={[{ category: 'Food', monthlyLimit: 100 }]} spendingByCategory={spending} />);
    expect(screen.getByText('Food').closest('div')).toHaveClass('bg-yellow-100');
  });

  it('should highlight exceeded budget (100%)', () => {
    const spending = { Food: 100 };
    render(<BudgetSummary budgets={[{ category: 'Food', monthlyLimit: 100 }]} spendingByCategory={spending} />);
    expect(screen.getByText('Food').closest('div')).toHaveClass('bg-red-100');
  });
});
