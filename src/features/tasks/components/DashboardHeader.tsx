import { LayoutDashboard, Moon, Sun, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useUIStore } from '../../../store/uiStore';
import { useIsGlobalFetching } from '../../../hooks/useTasks';

export const DashboardHeader = () => {
  const { theme, toggleTheme } = useUIStore();
  const isFetching = useIsGlobalFetching();

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-xl relative">
          <LayoutDashboard className="h-6 w-6 text-primary" />
          {isFetching && (
            <div className="absolute -top-1 -right-1 bg-background p-0.5 rounded-full">
              <RefreshCw className="h-3 w-3 text-primary animate-spin" />
            </div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            Pro Task Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">Manage your high-priority projects.</p>
        </div>
      </div>
      <Button variant="outline" size="icon" onClick={toggleTheme}>
        {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </Button>
    </header>
  );
};
