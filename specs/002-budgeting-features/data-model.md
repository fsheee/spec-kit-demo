# Data Model: Budgeting Features

This document defines the data structures for the Budgeting features.

## Budget Type

Represents a monthly budget for a specific expense category.

**TypeScript Interface:**

```typescript
export interface Budget {
  category: string; // The expense category this budget applies to
  monthlyLimit: number; // The maximum amount budgeted for this category per month
}
```

### Field Descriptions

- **category**: A string that must match one of the predefined expense categories (e.g., "Food", "Transport"). This acts as the unique identifier for a budget.
- **monthlyLimit**: A positive number representing the maximum amount allocated for this category for the current month.
