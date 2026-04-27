# 🎓 Pro Task Dashboard: Learning Guide

This guide breaks down the core concepts and advanced patterns implemented in this project to help you master modern React development.

---

## 1. 🏗️ Feature-Based Architecture

Unlike traditional "folder by type" structures (components/, hooks/, etc.), we use a **Feature-Based** structure:

- **Location**: `src/features/tasks/`
- **Benefit**: Keeps all related logic (components, hooks, types) together. It makes the codebase easier to navigate and scale as the project grows.
- **Learning Tip**: Notice how `TaskList`, `TaskForm`, and `TaskStats` all live in the same feature folder because they share the same domain logic.
- **မြန်မာလို**: Code တွေကို file type အလိုက် မခွဲဘဲ လုပ်ဆောင်ချက်အလိုက် (Tasks feature) ဆိုပြီး စုစည်းထားတာပါ။ ဒါက ပရောဂျက်ကြီးလာရင် code ရှာရတာ ပိုမြန်စေပါတယ်။

## 2. ⚡ State Management (Zustand)

We use **Zustand** for global UI state (theme, search, filters, pagination).

- **Persistence**: We use the `persist` middleware to save the theme and UI settings to `localStorage` automatically.
- **Selectors**: Look at `src/store/uiStore.ts`. We use specific selectors to avoid unnecessary re-renders.
- **Learning Tip**: Practice adding a new piece of global state (like "User Profile") to see how easily Zustand scales.
- **မြန်မာလို**: Application တစ်ခုလုံးမှာ သုံးမယ့် UI settings (ဥပမာ - Dark Mode) တွေကို သိမ်းတဲ့နေရာပါ။ localStorage မှာပါ သိမ်းပေးလို့ browser ပြန်ဖွင့်ရင်လည်း settings တွေ မပျောက်ပါဘူး။

## 3. 📡 Server State (TanStack Query)

Managing data from an API is handled by **TanStack Query (React Query)**.

- **Caching**: Data is cached automatically.
- **Invalidation**: When we create/delete a task, we use `queryClient.invalidateQueries` to tell React Query to fetch the fresh data.
- **Hooks**: All API logic is encapsulated in `src/hooks/useTasks.ts`.
- **Learning Tip**: Study the `useMutation` hook in `BulkActions.tsx` to see how complex side effects are handled.
- **မြန်မာလို**: Backend API ကလာတဲ့ data တွေကို စီမံခန့်ခွဲတဲ့နေရာပါ။ Caching နဲ့ Loading state ပြခြင်းတွေကို အလိုအလျောက် လုပ်ပေးပါတယ်။

## 4. 📝 Form Validation (Zod + React Hook Form)

Forms are the most complex part of many apps. We use a powerful combination:

- **Zod**: Defines the "schema" (the rules) for our data.
- **React Hook Form**: Manages the form state and error messages.
- **Learning Tip**: Check `src/features/tasks/components/TaskForm.tsx` to see how the `zodResolver` connects the two.
- **မြန်မာလို**: Form ထဲမှာ user ရိုက်တဲ့ data တွေက စည်းကမ်းချက်နဲ့ ညီမညီ စစ်ဆေးတာပါ။ Backend ရဲ့ Request Validation နဲ့ အယူအဆ တူပါတယ်။

## 5. 🔍 Performance Patterns

- **Debouncing**: We created a custom `useDebounce` hook to delay the search filtering. This prevents the UI from lagging while the user types.
    - **မြန်မာလို**: Logic တွေကို ခဏခဏ မလုပ်ဘဲ ခဏစောင့်ပြီးမှ တစ်ခါတည်း လုပ်တာဖြစ်ပါတယ်။ (Save CPU)
- **Derived State**: Instead of creating a new state for "Filtered Tasks", we calculate it on the fly using `useMemo` based on the original `tasks` array.
    - **မြန်မာလို**: ရှိပြီးသား data ကနေ လိုချင်တဲ့ data ကို တွက်ထုတ်ယူတာဖြစ်ပါတယ်။ (Avoid Bugs)
- **Learning Tip**: Compare `TaskList.tsx` before and after adding the pagination slicing logic.

## 6. 🎨 Modern Styling (Tailwind CSS v4)

- **CSS Variables**: We use the new Tailwind 4 engine which relies heavily on standard CSS variables.
- **Glassmorphism**: Subtle use of `backdrop-blur` and low-opacity backgrounds for a premium feel.
- **HSL Colors**: The dark/light mode is managed by swapping HSL color values in `src/index.css`.
- **မြန်မာလို**: Utility-first CSS ဖြစ်လို့ styling ရေးရတာ မြန်ဆန်ပြီး Dark/Light mode ပြောင်းရတာ အရမ်းလွယ်ကူပါတယ်။

## 7. 🛡️ Error Resilience

- **Global Error Boundary**: The `ErrorBoundary.tsx` component wraps the entire app. If a child component crashes, it shows a user-friendly error screen instead of a white screen.
- **Learning Tip**: Intentionally break a component (e.g., call a non-existent function) to see the Error Boundary in action.
- **မြန်မာလို**: App ထဲမှာ component တစ်ခု crash ဖြစ်သွားရင် white screen ကြီး မပေါ်ဘဲ error message လှလှလေး ပြပေးတာပါ။ App တစ်ခုလုံး ရပ်မသွားအောင် ကာကွယ်ပေးပါတယ်။

## 8. 🧪 Automated Testing (Vitest)
High-quality apps are verified by tests. We use **Vitest** and **React Testing Library**:
- **Unit Tests**: Verifying individual functions (see `src/lib/utils.test.ts`).
- **Component Tests**: Verifying UI behavior and interactions (see `src/components/ui/Button.test.tsx`).
- **Learning Tip**: Try writing a test for the `TaskStats` component to ensure it correctly calculates percentages or totals.
- **မြန်မာလို**: ကိုယ်ရေးထားတဲ့ code တွေက တကယ် အလုပ်လုပ်ရဲ့လားဆိုတာ script နဲ့ စမ်းသပ်တာပါ။ Feature အသစ်တွေ ထည့်တဲ့အခါ အဟောင်းတွေ ပျက်မပျက် စိတ်ချရပါတယ်။

## 9. 🦴 Skeleton Screens (Better UX)
Instead of a simple loading spinner, we use Skeletons:
- **Perceived Performance**: Makes the app feel faster by showing the layout before data arrives.
- **Implementation**: Check `src/features/tasks/components/TaskSkeleton.tsx`.
- **Learning Tip**: Use `animate-pulse` from Tailwind to create smooth transitions.
- **မြန်မာလို**: Data တက်မလာခင် နေရာလွတ်လေးတွေကို အရင်ပြထားတာပါ။ User အတွက် app က ပိုမြန်တယ်လို့ ခံစားရစေပါတယ်။

## 10. 🚀 Optimistic Updates (Senior Pattern)
The fastest UI is the one that doesn't wait for the server:
- **Concept**: Update the UI immediately, then sync with the server. If the server fails, roll back the UI.
- **Implementation**: Check the `useToggleTask` mutation in `src/hooks/useTasks.ts`.
- **Learning Tip**: Study how `onMutate` snapshots the current state for an easy rollback in `onError`.
- **မြန်မာလို**: API ဆီက confirmation မလာခင် UI ကို အရင် update လုပ်လိုက်တာပါ။ User အတွက် ချက်ချင်း လက်ငင်း တုံ့ပြန်မှုရစေပါတယ်။

## 11. 🏢 Service Layer Pattern (Full-Stack)
Decoupling API logic from the UI:
- **Location**: `src/services/TaskService.ts`
- **Benefit**: Mirrors backend architecture. If you change your API client (e.g., Axios to Fetch), you only change it in one place.
- **Learning Tip**: Notice how the Service layer handles data normalization and error catching before passing data to hooks.
- **မြန်မာလို**: API call တွေကို component ထဲမှာ မရေးဘဲ TaskService ထဲမှာ သီးသန့် ခွဲရေးတာပါ။ Backend architecture နဲ့ တူပြီး ထိန်းသိမ်းရ လွယ်ပါတယ်။

## 12. 🕵️ Axios Interceptors (Global Middleware)
Managing requests and responses globally:
- **Concept**: Similar to backend middleware.
- **Implementation**: Check the `apiClient` configuration in `src/services/TaskService.ts`.
- **Learning Tip**: Practice adding a "Global Auth Token" in the request interceptor.
- **မြန်မာလို**: API request/response တိုင်းမှာ ကြားဖြတ် လုပ်ဆောင်တဲ့ Middleware ပါ။ Logging နဲ့ Auth token တွေ ထည့်တဲ့အခါ သုံးပါတယ်။

## 13. 🔄 Background Polling (Real-time Sync)
Keeping data fresh without user action:
- **Implementation**: The `refetchInterval` option in `src/hooks/useTasks.ts`.
- **UX**: A subtle syncing indicator is shown in `DashboardHeader.tsx` using `useIsFetching`.
- **မြန်မာလို**: စက္ကန့်အနည်းငယ်ကြာတိုင်း နောက်ကွယ်ကနေ data အသစ် လှမ်းဆွဲတာပါ။ Browser ကို refresh မလုပ်ဘဲ data တွေ အမြဲ fresh ဖြစ်နေစေပါတယ်။

---

### 💡 Suggested Study Order

1. **TypeScript Interfaces** (`src/types/index.ts`)
2. **Custom Hooks** (`src/hooks/useTasks.ts`)
3. **UI Component Logic** (`src/features/tasks/components/TaskList.tsx`)
4. **Global Store** (`src/store/uiStore.ts`)
5. **Global Styling** (`src/index.css`)
6. **Automated Testing** (`src/lib/utils.test.ts`)

*Happy coding! May this project serve as a strong foundation for your React journey.*
