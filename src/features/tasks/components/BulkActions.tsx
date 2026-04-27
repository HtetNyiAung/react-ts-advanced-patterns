import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TaskService } from '../../../services/TaskService';
import { Button } from '../../../components/ui/Button';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTasks } from '../../../hooks/useTasks';

export const BulkActions = () => {
  const queryClient = useQueryClient();
  const { data: tasks } = useTasks();
  
  const completedCount = tasks?.filter(t => t.completed).length || 0;

  const { mutate: clearCompleted, isPending } = useMutation({
    mutationFn: async () => {
      const completedTasks = tasks?.filter(t => t.completed) || [];
      // In a real API, we'd send a bulk delete request.
      // Here we simulate it by calling the single delete for each (or just a delay)
      await Promise.all(completedTasks.map(t => TaskService.deleteTask(t.id)));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      toast.success('Completed tasks cleared');
    },
  });

  if (completedCount === 0) return null;

  return (
    <Button 
      variant="ghost" 
      size="sm" 
      onClick={() => clearCompleted()}
      disabled={isPending}
      className="text-xs text-muted-foreground hover:text-destructive h-7 px-2"
    >
      <Trash2 className="h-3 w-3 mr-1" />
      Clear Completed ({completedCount})
    </Button>
  );
};
