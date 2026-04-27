# Pro Task Dashboard

A professional-grade React application showcasing a clean, feature-based architecture with a modern TypeScript stack. This project demonstrates best practices in state management, data fetching, and UI/UX design.

## 🚀 Tech Stack

- **Framework**: React 18+ (with TypeScript)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 (Modern engine)
- **State Management**: Zustand (with Persistence)
- **Data Fetching**: TanStack Query (React Query)
- **Validation**: Zod + React Hook Form
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Testing**: Vitest + React Testing Library

## 🏗️ Architecture & Clean Code

The project follows a **Feature-Based Folder Structure**, which group logic, components, and hooks by their domain (e.g., `features/tasks`).

### Key Patterns & Principles:
- **Custom Hooks**: Separation of concerns by moving complex logic into reusable hooks (e.g., `useTasks`, `useDebounce`).
- **Clean Architecture**: Decoupling the API layer from the UI components.
- **Strict Type Safety**: Comprehensive TypeScript interfaces and Zod schemas for runtime validation.
- **Performance Optimization**: Efficient use of `useMemo` for filtering and debouncing for search inputs.
- **Skeleton Screens**: Improved perceived performance using animated placeholders during data loading.
- **Optimistic Updates**: Immediate UI feedback for data mutations (like toggling tasks) before API confirmation.
- **Global Error Handling**: A robust `ErrorBoundary` to catch and display runtime crashes gracefully.
- **Mock API Service**: A simulated backend using Axios and JSONPlaceholder with artificial delays.

## 📚 What You Should Learn (Mastery Path)

To master the patterns used in this project, I recommend focusing on these topics:

### 1. Advanced React Patterns
- **Rules of Hooks**: Understand why hooks must be called at the top level (crucial for stability).
- **Component Decomposition**: Learn how to break large views (like `TaskDashboard`) into smaller, focused components (like `DashboardHeader`).
- **Error Boundaries**: How to catch and handle errors at different levels of your application.

### 2. State Management (Zustand)
- **Store Slicing**: How to organize state into logical stores.
- **Middleware**: Using `persist` to save state (like themes) across page reloads.

### 3. Server State (TanStack Query)
- **Query Keys**: How to manage cache invalidation properly.
- **Mutations**: Handling optimistic updates or refetching after data changes.

### 4. Modern CSS (Tailwind 4)
- **Theme Variables**: Using the `@theme` block to create a consistent design system.
- **HSL Color Systems**: Implementing Dark/Light modes using CSS variables.

### 5. Form Validation (Zod)
- **Schema Composition**: Creating reusable schemas for data integrity.
- **Resolver Pattern**: Integrating Zod with React Hook Form for seamless validation.

## 🛠️ Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Run Tests**:
   ```bash
   npm test
   ```

5. **Open Test UI**:
   ```bash
   npm run test:ui
   ```

---
*Created with focus on clean code and professional standards.*
