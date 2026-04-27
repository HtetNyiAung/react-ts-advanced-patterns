import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { CreateTaskInput } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useCreateTask } from '../../../hooks/useTasks';
import { PlusCircle } from 'lucide-react';
import { z } from 'zod';
import { toast } from 'sonner';

const formSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  priority: z.enum(['Low', 'Medium', 'High']),
  completed: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export const TaskForm = () => {
  const { mutate: createTask, isPending } = useCreateTask();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'Medium',
      completed: false,
    },
  });

  const onSubmit = (data: FormValues) => {
    createTask(data as CreateTaskInput, {
      onSuccess: () => {
        reset();
        toast.success('Task created successfully');
      },
      onError: () => {
        toast.error('Failed to create task');
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Input
            placeholder="Task title..."
            {...register('title')}
            className={errors.title ? 'border-destructive' : ''}
          />
          {errors.title && (
            <span className="text-xs text-destructive">{errors.title.message}</span>
          )}
        </div>
        
        <select
          {...register('priority')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <Input
        placeholder="Description (optional)..."
        {...register('description')}
      />

      <Button type="submit" disabled={isPending} className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" />
        {isPending ? 'Creating...' : 'Add Task'}
      </Button>
    </form>
  );
};
