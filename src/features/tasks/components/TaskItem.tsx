import type { Task, Priority } from '../../../types';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent } from '../../../components/ui/Card';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useToggleTask, useDeleteTask } from '../../../hooks/useTasks';
import { cn } from '../../../lib/utils';
import { toast } from 'sonner';

interface TaskItemProps {
  task: Task;
}

export const TaskItem = ({ task }: TaskItemProps) => {
  const { mutate: toggleTask } = useToggleTask();
  const { mutate: deleteTask } = useDeleteTask();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id, {
        onSuccess: () => {
          toast.success('Task deleted successfully');
        },
        onError: () => {
          toast.error('Failed to delete task');
        },
      });
    }
  };

  const priorityColors: Record<Priority, "outline" | "secondary" | "destructive" | "warning"> = {
    Low: 'outline',
    Medium: 'secondary',
    High: 'destructive',
  };

  return (
    <Card className={cn("transition-all duration-200", task.completed && "opacity-60")}>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <button 
            onClick={() => toggleTask(task.id)}
            className="text-primary hover:scale-110 transition-transform"
          >
            {task.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
          </button>
          <div className="overflow-hidden">
            <h4 className={cn("font-medium truncate", task.completed && "line-through")}>
              {task.title}
            </h4>
            <p className="text-xs text-muted-foreground truncate">{task.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={priorityColors[task.priority]}>{task.priority}</Badge>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-destructive"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
