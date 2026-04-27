import { Search, Filter } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { useUIStore } from '../../../store/uiStore';
import { cn } from '../../../lib/utils';

export const TaskFilters = () => {
  const { searchQuery, setSearchQuery, priorityFilter, setPriorityFilter } = useUIStore();

  const filters: ('All' | 'Low' | 'Medium' | 'High')[] = ['All', 'Low', 'Medium', 'High'];

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="h-4 w-4 text-muted-foreground mr-2 shrink-0" />
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setPriorityFilter(filter)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap",
              priorityFilter === filter 
                ? "bg-primary text-primary-foreground shadow-md" 
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};
