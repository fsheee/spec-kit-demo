# Tasks: Budgeting Features

**Input**: Design documents from `/specs/002-budgeting-features/`

This task list is generated from the feature specification and implementation plan. Tasks are organized by user story to enable independent, incremental development.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Define the core data structure for budgeting.

- [x] T001 [P] Extend `app/(types)/index.ts` to include the `Budget` interface.

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Extend the core data management hook to handle budget data.

- [x] T002 Extend `useExpenses` custom hook in `app/(hooks)/use-expenses.ts` to manage budget state and interact with LocalStorage. This includes functions for `setBudget`, `getBudget`, and calculating `spendingByCategory`.
- [x] T003 Update unit tests for `useExpenses` hook in `tests/hooks/use-expenses.test.ts` to cover budget-related logic.

## Phase 3: User Story 1 - Set Monthly Budgets (P1)

**Goal**: A user can set and save monthly budget limits for each category.
**Independent Test**: A user can define and save monthly budget limits for all available categories, and these limits are displayed correctly.

- [x] T004 [P] [US1] Create `BudgetForm` component in `app/(components)/budget-form.tsx` to allow users to set budgets for categories.
- [x] T005 [US1] Integrate `BudgetForm` into `app/page.tsx` (e.g., in a dedicated budgeting section or modal).
- [x] T006 [P] [US1] Write integration tests for `BudgetForm` in `tests/components/budget-form.test.tsx`.

## Phase 4: User Story 2 - Monitor Spending Against Budget (P1)

**Goal**: The user can see their current spending against their set budget for each category.
**Independent Test**: The application accurately displays current spending versus budget for each category, updating in real-time with new expenses.

- [x] T007 [P] [US2] Create `BudgetSummary` component in `app/(components)/budget-summary.tsx` to display spending against budgets.
- [x] T008 [US2] Integrate `BudgetSummary` into `app/page.tsx`.
- [x] T009 [P] [US2] Write integration tests for `BudgetSummary` in `tests/components/budget-summary.test.tsx`.

## Phase 5: User Story 3 - Visual Spending Alerts (P2)

**Goal**: The user receives visual alerts when spending in a category is approaching or has exceeded its budget.
**Independent Test**: The application visually highlights categories where spending is near or over budget.

- [x] T010 [US3] Implement visual alerting logic within `BudgetSummary` component (e.g., conditional styling based on spending percentage).

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cleanup.

- [x] T011 Perform manual end-to-end testing of all budgeting user stories.
- [x] T012 Review and refactor code for clarity and adherence to the constitution.
- [x] T013 Validate that all UI text and error messages are clear and user-friendly.

## Implementation Strategy

### MVP First (User Stories 1 & 2)

1.  Complete Phase 1 & 2 (Setup & Foundational).
2.  Complete all tasks for Phase 3 (Set Monthly Budgets).
3.  Complete all tasks for Phase 4 (Monitor Spending Against Budget).
4.  **STOP and VALIDATE**: At this point, users can set budgets and see their spending against them.

### Incremental Delivery

1.  Deliver the MVP (Phases 1-4).
2.  Add Visual Spending Alerts (Phase 5).
3.  Complete Polish phase (Phase 6).
