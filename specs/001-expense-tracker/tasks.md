# Tasks: Basic Expense Tracker

**Input**: Design documents from `/specs/001-expense-tracker/`

This task list is generated from the feature specification and implementation plan. Tasks are organized by user story to enable independent, incremental development.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Define the core data structure for the application.

- [x] T001 [P] Define the `Expense` interface and a list of predefined categories in `app/(types)/index.ts`.

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the core logic for data management that all UI components will depend on.

- [x] T002 Create the `useExpenses` custom hook in `app/(hooks)/use-expenses.ts`. This hook will manage all interactions with LocalStorage (reading, adding, deleting) and hold the application state.
- [x] T003 Write unit tests for the `useExpenses` hook in `tests/hooks/use-expenses.test.ts` to verify LocalStorage logic.

## Phase 3: User Story 1 & 2 - Core UI and Add/View Logic (Priority: P1)

**Goal**: A user can see their list of expenses (or an empty state) and can add a new expense.
**Independent Test**: The main page renders, shows a welcome message if no expenses exist, and a newly added expense appears in the list.

- [x] T004 [P] [US1] Create the main UI shell in `app/page.tsx`. This component will integrate the `useExpenses` hook and compose the other UI components together.
- [x] T005 [P] [US1] Create the `ExpenseForm` component in `app/(components)/expense-form.tsx`. It will contain the form inputs for amount, category, and date.
- [x] T006 [P] [US1] Create the `ExpenseList` component in `app/(components)/expense-list.tsx`. It will be responsible for rendering the list of expense items.
- [x] T007 [P] [US1] Create the `ExpenseItem` component in `app/(components)/expense-item.tsx` to display a single expense.
- [x] T008 [US1] Implement the empty state view within `app/page.tsx` to handle the case where there are no expenses.
- [x] T009 [US2] Implement the `addExpense` functionality within the `useExpenses` hook and connect it to the `ExpenseForm` component.
- [x] T010 [P] [US2] Write integration tests for the `ExpenseForm` component in `tests/components/expense-form.test.tsx`.

## Phase 4: User Story 3 - View Totals (Priority: P1)

**Goal**: The user can see a running total of all their expenses.
**Independent Test**: The total amount displayed on the screen updates correctly when an expense is added or removed.

- [x] T011 [P] [US3] Create the `TotalDisplay` component in `app/(components)/total-display.tsx`.
- [x] T012 [US3] Implement the total calculation logic within the `useExpenses` hook and pass the result to the `TotalDisplay` component.

## Phase 5: User Story 4 - Delete an Expense (Priority: P2)

**Goal**: The user can remove an expense from their list.
**Independent Test**: Clicking a delete button on an expense item removes it from the list and updates the total.

- [x] T013 [US4] Implement the `deleteExpense` functionality in the `useExpenses` hook.
- [x] T014 [US4] Add a delete button to the `ExpenseItem` component and connect it to the `deleteExpense` function.
- [x] T015 [P] [US4] Write integration tests for the delete functionality in `tests/components/expense-list.test.tsx`.

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cleanup.

- [x] T016 Perform manual end-to-end testing of all user stories.
- [x] T017 Review and refactor code for clarity and adherence to the constitution.
- [x] T018 Validate that all UI text and error messages are clear and user-friendly.

## Implementation Strategy

### MVP First (User Stories 1 & 2)

1.  Complete Phase 1 & 2 (Setup & Foundational).
2.  Complete all tasks for Phase 3 (Core UI and Add/View Logic).
3.  **STOP and VALIDATE**: At this point, the core MVP is functional. A user can add and see expenses, which is a valuable standalone product.

### Incremental Delivery

1.  Deliver the MVP.
2.  Add Totals (Phase 4).
3.  Add Delete functionality (Phase 5).
4.  Complete Polish phase.
