# Research: Client-Side Data Persistence

**Context**: The feature requires data to be persisted on the client-side without a backend database. The user also mentioned using Next.js Server Actions.

## Decision: Use React Hooks with the Native `localStorage` API

We will create a custom React hook (`useExpenses`) that encapsulates all logic for interacting with the browser's `localStorage`. This hook will manage reading, writing, and deleting expenses, and will provide the state to the rest of the application.

**Rationale**:

- **Simplicity**: This approach is the most direct way to achieve client-side persistence. It requires no external libraries and leverages core React features (`useState`, `useEffect`).
- **Alignment with Constraints**: It perfectly fits the "no server-side database" and "no user auth" requirements.
- **Testability**: The custom hook can be easily isolated and tested, ensuring the data management logic is robust.

## Alternatives Considered

### 1. `localforage` Library

- **Description**: A JavaScript library that provides a simple, asynchronous API over client-side data stores, including `localStorage`, `IndexedDB`, and `WebSQL`.
- **Reason for Rejection**: While `localforage` is excellent for more complex scenarios, it adds an unnecessary dependency for this project. The simple key-value nature of `localStorage` is sufficient for storing an array of expenses, and using the native API keeps the project lightweight.

### 2. Next.js Server Actions

- **Description**: The user mentioned using Server Actions. These are functions that run on the server and can be called from client-side components.
- **Reason for Rejection**: Server Actions cannot directly access the browser's `localStorage`, which only exists on the client. To use Server Actions for data persistence in this context, the client would need to send its entire `localStorage` data to the server with every request, and the server would then send it back. This is highly inefficient, defeats the purpose of client-side storage, and introduces unnecessary complexity. Therefore, a purely client-side approach is the correct architecture for this feature.
