# Data Model: Expense Tracker

This document defines the data structures for the Expense Tracker feature.

## Expense Type

Represents a single expense entry.

**TypeScript Interface:**

```typescript
export interface Expense {
  id: string; // A unique identifier, e.g., a timestamp or UUID
  amount: number; // The monetary value of the expense
  category: string; // The category of the expense, from a predefined list
  date: string; // The date of the expense in ISO format (e.g., "2025-11-02")
}
```

### Field Descriptions

- **id**: A unique string to identify each expense. This is crucial for update and delete operations. Can be generated on the client using `Date.now().toString()` or a library like `uuid`.
- **amount**: A positive number representing the cost of the expense.
- **category**: A string that must match one of the predefined categories (e.g., "Food", "Transport").
- **date**: A string representation of the date the expense was incurred.
