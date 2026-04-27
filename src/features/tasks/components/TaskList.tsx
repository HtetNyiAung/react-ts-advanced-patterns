import { useMemo } from 'react';
import { useTasks } from '../../../hooks/useTasks';
import { TaskItem } from './TaskItem';
import { useUIStore } from '../../../store/uiStore';
import { useDebounce } from '../../../hooks/useDebounce';
import { Loader2 } from 'lucide-react';
import { Pagination } from './Pagination';
import { TaskListSkeleton } from './TaskSkeleton';

export const TaskList = () => {
  const { data: tasks, isLoading, isError } = useTasks();
  const { searchQuery, priorityFilter, currentPage } = useUIStore();
  const debouncedSearch = useDebounce(searchQuery, 300);
  
  const ITEMS_PER_PAGE = 5;

  const filteredTasks = useMemo(() => {
    return tasks?.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, debouncedSearch, priorityFilter]);

  const pagedTasks = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTasks?.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTasks, currentPage]);

  if (isLoading) {
    return <TaskListSkeleton />;
  }

  if (isError) {
    return (
      <div className="p-8 text-center border-2 border-dashed rounded-lg border-destructive/20 bg-destructive/5">
        <p className="text-destructive font-medium">Failed to load tasks</p>
        <p className="text-xs text-muted-foreground mt-1">Please check your connection and try again.</p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed rounded-lg bg-muted/5">
        <p className="font-medium">No tasks yet</p>
        <p className="text-xs">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 mt-6">
      {filteredTasks && filteredTasks.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground border border-dashed rounded-lg">
          <p>No tasks found matching <span className="font-semibold text-foreground">"{debouncedSearch}"</span></p>
        </div>
      ) : (
        <>
          {pagedTasks?.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
          <Pagination 
            totalItems={filteredTasks?.length || 0} 
            itemsPerPage={ITEMS_PER_PAGE} 
          />
        </>
      )}
    </div>
  );
};
