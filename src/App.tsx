import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TaskDashboard } from './features/tasks/components/TaskDashboard';
import { useUIStore } from './store/uiStore';
import { useEffect } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Toaster } from 'sonner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const theme = useUIStore((state) => state.theme);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Toaster richColors position="top-right" />
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
          <TaskDashboard />
        </div>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
